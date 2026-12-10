import { NextResponse } from "next/server";
import crypto from "node:crypto";
import { createClient } from "@/lib/supabase/server";
import { getProductBySlug } from "@/data/products";
import { createOrderSchema } from "@/lib/validations";

function generateOrderNumber(): string {
  const randomSuffix = crypto.randomBytes(3).toString("hex").toUpperCase();
  return `LASA-${randomSuffix}`;
}

export async function POST(request: Request) {
  const supabase = await createClient();
  if (!supabase) {
    return NextResponse.json({ error: "Service unavailable." }, { status: 503 });
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Authentication required." }, { status: 401 });
  }

  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }

  const parsed = createOrderSchema.safeParse(rawBody);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Invalid checkout details." },
      { status: 400 }
    );
  }

  // Recompute all product prices exclusively on the server from authoritative catalog
  const verifiedItems: {
    product_id: string;
    title: string;
    selected_size: string;
    quantity: number;
    unit_price_inr: number;
  }[] = [];

  let subtotalInr = 0;

  for (const reqItem of parsed.data.items) {
    const product = getProductBySlug(reqItem.productId);
    if (!product) {
      return NextResponse.json(
        { error: `Product not found: ${reqItem.productId}` },
        { status: 400 }
      );
    }

    subtotalInr += product.priceNumber * reqItem.quantity;
    verifiedItems.push({
      product_id: product.id,
      title: product.title,
      selected_size: reqItem.selectedSize,
      quantity: reqItem.quantity,
      unit_price_inr: product.priceNumber,
    });
  }

  const totalInr = subtotalInr;
  const orderNumber = generateOrderNumber();

  // Optionally save shipping address to customer's address book
  if (parsed.data.saveAddress) {
    const addr = parsed.data.shippingAddress;
    if (addr.isDefault) {
      await supabase
        .from("addresses")
        .update({ is_default: false })
        .eq("user_id", user.id);
    }

    await supabase.from("addresses").insert({
      user_id: user.id,
      full_name: addr.fullName,
      phone: addr.phone,
      line1: addr.line1,
      line2: addr.line2,
      city: addr.city,
      state: addr.state,
      pincode: addr.pincode,
      country: addr.country,
      is_default: addr.isDefault,
    });
  }

  const { data: order, error: orderError } = await supabase
    .from("orders")
    .insert({
      order_number: orderNumber,
      user_id: user.id,
      status: "awaiting_payment",
      currency: "INR",
      subtotal_inr: subtotalInr,
      total_inr: totalInr,
      shipping_address: parsed.data.shippingAddress,
    })
    .select("id, order_number, total_inr")
    .single();

  if (orderError || !order) {
    return NextResponse.json(
      { error: orderError?.message || "Could not create order." },
      { status: 500 }
    );
  }

  const { error: itemsError } = await supabase.from("order_items").insert(
    verifiedItems.map((item) => ({
      order_id: order.id,
      ...item,
    }))
  );

  if (itemsError) {
    return NextResponse.json(
      { error: "Order created, but failed to attach items." },
      { status: 500 }
    );
  }

  // Clear persisted cart after order creation
  await supabase.from("cart_items").delete().eq("user_id", user.id);

  const merchantUpiId = process.env.NEXT_PUBLIC_MERCHANT_UPI_ID?.trim() || "";
  const merchantName = process.env.NEXT_PUBLIC_MERCHANT_NAME?.trim() || "LOVE LASA";

  const upiUri = merchantUpiId
    ? `upi://pay?pa=${encodeURIComponent(merchantUpiId)}&pn=${encodeURIComponent(
        merchantName
      )}&am=${order.total_inr}&cu=INR&tn=${encodeURIComponent(order.order_number)}`
    : null;

  return NextResponse.json({
    orderId: order.id,
    orderNumber: order.order_number,
    totalInr: order.total_inr,
    merchantUpiId,
    merchantName,
    upiUri,
  });
}
