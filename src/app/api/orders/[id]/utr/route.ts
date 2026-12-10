import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { submitUtrSchema } from "@/lib/validations";

export async function POST(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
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

  const parsed = submitUtrSchema.safeParse(rawBody);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Invalid UPI reference." },
      { status: 400 }
    );
  }

  const { data: updated, error } = await supabase
    .from("orders")
    .update({
      upi_ref: parsed.data.upiRef,
      status: "pending_verification",
      updated_at: new Date().toISOString(),
    })
    .eq("id", id)
    .eq("user_id", user.id)
    .in("status", ["awaiting_payment", "pending_verification"])
    .select("id, order_number, status, upi_ref")
    .maybeSingle();

  if (error || !updated) {
    return NextResponse.json(
      { error: error?.message || "Order cannot be updated right now." },
      { status: 400 }
    );
  }

  return NextResponse.json({
    orderId: updated.id,
    orderNumber: updated.order_number,
    status: updated.status,
    upiRef: updated.upi_ref,
  });
}
