import { NextResponse } from "next/server";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);
const escapeHtml = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");

export async function POST(request: Request) {
  try {
    const data = await request.json();

    const { name, email, phone, service, message } = data;

    if (!name || !email || !phone || !service || !message) {
      return NextResponse.json(
        {
          message: "All fields are required.",
        },
        { status: 400 },
      );
    }

    const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    if (!isValidEmail) {
      return NextResponse.json(
        {
          message: "Please provide a valid email address.",
        },
        { status: 400 },
      );
    }

    const isValidPhone = /^[0-9+\-\s()]{7,20}$/.test(phone);

    if (!isValidPhone) {
      return NextResponse.json(
        {
          message: "Please provide a valid phone number.",
        },
        { status: 400 },
      );
    }
    const trimmedMessage = message.trim();

    if (trimmedMessage.length < 10 || trimmedMessage.length > 1000) {
      return NextResponse.json(
        {
          message: "Message must be between 10 and 1000 characters.",
        },
        { status: 400 },
      );
    }
    const validServices = [
      "air-conditioning",
      "heating-systems",
      "hvac-repairs",
      "plumbing-installation",
      "drain-cleaning",
      "consultation-and-maintenance",
    ];

    if (!validServices.includes(service)) {
      return NextResponse.json(
        {
          message: "Please select a valid service.",
        },
        { status: 400 },
      );
    }

    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const safePhone = escapeHtml(phone);
    const safeService = escapeHtml(service);
    const safeMessage = escapeHtml(trimmedMessage);

    await resend.emails.send({
      from: "NorthPeak HVAC <onboarding@resend.dev>",
      to: "tonanubi@gmail.com",
      subject: `New HVAC Service Request from ${safeName}`,
      html: `
        <h2>New Contact Form Submission</h2>

        <p><strong>Name:</strong> ${safeName}</p>
        <p><strong>Email:</strong> ${safeEmail}</p>
        <p><strong>Phone:</strong> ${safePhone}</p>
        <p><strong>Service:</strong> ${safeService}</p>
        <p><strong>Message:</strong> ${safeMessage}</p>
      `,
    });

    return NextResponse.json({
      message: "Email sent successfully",
    });
  } catch (error) {
    console.error("Contact form error:", error);

    return NextResponse.json(
      {
        message: "Something went wrong while sending the message.",
      },
      { status: 500 },
    );
  }
}
