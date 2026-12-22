import {
  BASE_URL,
  CONTACT_EMAIL,
  CONTACT_SENDER,
  ROUTES,
} from "@/lib/constants";
import { escapeHtml } from "@/lib/contact/escape";
import { isRateLimited } from "@/lib/contact/rate-limit";
import { contactSchema } from "@/lib/contact/types";
import { getCloudflareContext } from "@opennextjs/cloudflare";
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

export async function POST(request: NextRequest) {
  try {
    // Best-effort per-instance rate limit, keyed by the caller's IP.
    const key =
      request.headers.get("cf-connecting-ip") ??
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
      "unknown";

    if (isRateLimited(key)) {
      return NextResponse.json({ error: "Too many requests" }, { status: 429 });
    }

    const body = await request.json();

    // Validate the request body using the contact schema
    const result = contactSchema.safeParse(body);

    if (!result.success) {
      return NextResponse.json(
        {
          error: "Invalid form data",
          issues: z.treeifyError(result.error),
        },
        { status: 400 },
      );
    }

    const { name, email, subject, message } = result.data;

    if (!CONTACT_EMAIL) {
      console.error("CONTACT_EMAIL is not configured");
      return NextResponse.json(
        { error: "Contact email not configured" },
        { status: 500 },
      );
    }

    // Cloudflare Email Service, through the Worker's `EMAIL` binding (wrangler.jsonc). On the
    // Workers Free plan it only sends to verified destination addresses, which CONTACT_EMAIL is.
    const { env } = getCloudflareContext();
    const info = await env.EMAIL.send({
      from: CONTACT_SENDER,
      to: CONTACT_EMAIL,
      subject: `Contact Form: ${subject}`,
      html: `
          <p><strong>From:</strong> ${escapeHtml(name)} (${escapeHtml(email)})</p>
          <p><strong>Subject:</strong> ${escapeHtml(subject)}</p>
          <p><strong>Message:</strong> ${escapeHtml(message)}</p>
          <p>This message was sent from <a href="${BASE_URL + ROUTES.contact}">your contact page</a>.</p>
        `,
      replyTo: email,
    });

    return NextResponse.json(
      {
        success: true,
        message: "Email sent successfully",
        id: info.messageId,
      },
      { status: 200 },
    );
  } catch (error) {
    console.error("Contact form error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}
