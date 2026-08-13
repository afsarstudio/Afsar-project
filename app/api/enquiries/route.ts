import { NextRequest, NextResponse } from "next/server";
import { Enquiry } from "@/lib/config";

// In-memory data store for enquiries submitted via the contact form
let serverEnquiries: Enquiry[] = [
  {
    id: "sample-1",
    name: "Rajesh Kumar",
    businessName: "Kumar Textiles",
    email: "rajesh@kumartextiles.in",
    whatsapp: "+91 8795171853",
    projectType: "E-commerce",
    message: "We want to build a premium online store for our ethnic wear collection. It should be fast and support responsive product discovery.",
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(), // 2 days ago
  },
  {
    id: "sample-2",
    name: "Sarah Jenkins",
    businessName: "Zenith Cafe",
    email: "sarah@zenithcafe.com",
    whatsapp: "+14155552671",
    projectType: "Website",
    message: "Looking for a clean, single-page website for our newly opened local coffee shop and bakery. We love minimalist layouts.",
    createdAt: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString(), // 6 hours ago
  }
];

export async function GET() {
  return NextResponse.json({ success: true, enquiries: serverEnquiries });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, businessName, email, whatsapp, projectType, message } = body;

    // Server-side validation
    if (!name || !email || !whatsapp || !projectType || !message) {
      return NextResponse.json(
        { success: false, error: "Missing required fields (Name, Email, WhatsApp, Project Type, Message)" },
        { status: 400 }
      );
    }

    const newEnquiry: Enquiry = {
      id: `enquiry-${Date.now()}`,
      name,
      businessName: businessName || "N/A",
      email,
      whatsapp,
      projectType,
      message,
      createdAt: new Date().toISOString(),
    };

    serverEnquiries.unshift(newEnquiry); // Put newest first

    return NextResponse.json({ success: true, enquiry: newEnquiry });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
