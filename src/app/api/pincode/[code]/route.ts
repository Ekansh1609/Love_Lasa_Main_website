import { NextResponse } from "next/server";
import { indianPincodeSchema } from "@/lib/validations";

interface IndiaPostOffice {
  Name?: string;
  District?: string;
  State?: string;
  DeliveryStatus?: string;
}

interface IndiaPostResponseItem {
  Status?: string;
  Message?: string;
  PostOffice?: IndiaPostOffice[] | null;
}

export async function GET(
  _request: Request,
  context: { params: Promise<{ code: string }> }
) {
  const { code } = await context.params;
  const parsed = indianPincodeSchema.safeParse(code);

  if (!parsed.success) {
    return NextResponse.json(
      { valid: false, error: parsed.error.issues[0]?.message || "Invalid pincode." },
      { status: 400 }
    );
  }

  const pincode = parsed.data;

  try {
    const res = await fetch(`https://api.postalpincode.in/pincode/${pincode}`, {
      next: { revalidate: 86400 },
      signal: AbortSignal.timeout(5000),
    });

    if (!res.ok) {
      return NextResponse.json(
        { valid: false, error: "Unable to verify pincode right now. Please enter city and state manually." },
        { status: 502 }
      );
    }

    const payload = (await res.json()) as IndiaPostResponseItem[];
    const first = payload?.[0];
    const offices = first?.PostOffice ?? [];

    if (first?.Status !== "Success" || offices.length === 0) {
      return NextResponse.json(
        { valid: false, error: "Pincode not found. Please check and try again." },
        { status: 404 }
      );
    }

    const primaryOffice = offices[0];
    return NextResponse.json({
      valid: true,
      pincode,
      city: primaryOffice.District || "",
      state: primaryOffice.State || "",
      country: "India",
      area: primaryOffice.Name || "",
    });
  } catch {
    return NextResponse.json(
      { valid: false, error: "Pincode lookup timed out. You can still enter city and state manually." },
      { status: 504 }
    );
  }
}
