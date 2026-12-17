import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { createClient } from "@supabase/supabase-js";
import { sendLeadNotification } from "@/lib/notify";
import {
  insertLeadWithSource,
  resolveSourceInfo,
} from "@/lib/source-tracking";
import { guardPublicApi, honeypotResponse } from "@/lib/security";

export async function POST(request: Request) {
  const guard = guardPublicApi(request, "contact", 5);
  if (guard) return guard;
  try {
    const body = await request.json();

    const trap = honeypotResponse(body, "contact", request);
    if (trap) return trap;
    const { name, email, phone, service, message } = body;

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Name, email and message are required" },
        { status: 400 }
      );
    }

    // ✅ DATABASE-FIRST: save the lead to Supabase BEFORE anything else,
    // so a lead is never lost because email fails (the Gmail send is
    // currently broken live). If the DB insert fails (e.g. Supabase env
    // vars not configured yet), fall through to the old email-only
    // behaviour — never crash the form.
    let savedToDb = false;
    const supabaseUrl = process.env.SUPABASE_URL;
    const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
    if (supabaseUrl && supabaseKey) {
      try {
        const supabase = createClient(supabaseUrl, supabaseKey);
        // Source tracking (UTM + referrer, classified): frontend fields
        // win, Referer header fills the landing page + UTM when absent.
        // The insert retries without the source fields when the columns
        // do not exist yet (schema not run) — the lead is still saved.
        const sourceInfo = resolveSourceInfo(body, request);
        const { error } = await insertLeadWithSource(
          supabase,
          "nextgen_contact_messages",
          {
            name,
            email,
            phone: phone || null,
            service: service || null,
            message,
          },
          sourceInfo,
          "id"
        );
        if (error) {
          console.error("Supabase insert failed:", error.message);
        } else {
          savedToDb = true;
        }
      } catch (dbError: any) {
        console.error(
          "Supabase insert failed:",
          dbError?.message || dbError
        );
      }
    } else {
      console.warn(
        "Supabase env vars not set — contact form running email-only (DB save skipped)."
      );
    }

    // ✅ Check env vars
    const smtpEmail = process.env.SMTP_EMAIL;
    const smtpPass = process.env.SMTP_PASSWORD;
    const adminEmail = process.env.ADMIN_EMAIL;

    if (!smtpEmail || !smtpPass || !adminEmail) {
      console.error("Missing env vars:", {
        SMTP_EMAIL: smtpEmail ? "set" : "MISSING",
        SMTP_PASSWORD: smtpPass ? "set" : "MISSING",
        ADMIN_EMAIL: adminEmail ? "set" : "MISSING",
      });
      // Lead already saved in the DB — the request still succeeds.
      if (savedToDb) {
        await sendLeadNotification({
          brand: "NextGen Book Publishers",
          type: "Contact form",
          name,
          email,
          phone,
          service,
          message,
        });
        return NextResponse.json(
          { success: true, message: "Message received" },
          { status: 200 }
        );
      }
      return NextResponse.json(
        { error: "Server email config missing. Check env variables." },
        { status: 500 }
      );
    }

    // ✅ Proper Gmail SMTP config (reliable)
    const transporter = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 465,
      secure: true, // SSL
      auth: {
        user: smtpEmail,
        pass: smtpPass,
      },
      tls: {
        rejectUnauthorized: false,
      },
    });

    const mailOptions = {
      from: `"NexGen Leads" <${smtpEmail}>`,
      // Full lead details go to the admin inbox AND Kelley Jackson AND
      // the seller Ryan (user rule, Dec 9). Dedupe so nobody gets it twice.
      to: [
        ...new Set([
          adminEmail,
          "kelleyjackson004@gmail.com",
          "ryan@dezignloop.com",
        ]),
      ],
      subject: `New Lead: ${name} — ${service || "General Inquiry"}`,
      replyTo: email,
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>New Lead</title>
        </head>
        <body style="margin:0; padding:0; background-color:#0a0a0a; font-family:Arial,Helvetica,sans-serif;">
          <table width="100%" cellpadding="0" cellspacing="0" style="background-color:#0a0a0a; padding:40px 20px;">
            <tr>
              <td align="center">
                <table width="600" cellpadding="0" cellspacing="0" style="background-color:#111111; border:1px solid #d4af37; border-radius:12px; overflow:hidden;">
                  
                  <!-- Header -->
                  <tr>
                    <td style="background-color:#0f0f0f; padding:30px; text-align:center; border-bottom:2px solid #d4af37;">
                      <h1 style="color:#d4af37; margin:0; font-size:24px; font-weight:bold;">NexGen Book Publishers</h1>
                      <p style="color:#c9b896; margin:8px 0 0 0; font-size:14px;">New Contact Form Submission</p>
                    </td>
                  </tr>

                  <!-- Body -->
                  <tr>
                    <td style="padding:30px;">
                      
                      <table width="100%" cellpadding="0" cellspacing="0">
                        <tr>
                          <td style="padding-bottom:20px;">
                            <p style="color:#d4af37; font-size:11px; text-transform:uppercase; letter-spacing:0.1em; margin:0 0 6px 0; font-weight:bold;">Full Name</p>
                            <p style="color:#e5e5e5; font-size:16px; margin:0;">${name}</p>
                          </td>
                        </tr>
                        
                        <tr>
                          <td style="padding-bottom:20px;">
                            <p style="color:#d4af37; font-size:11px; text-transform:uppercase; letter-spacing:0.1em; margin:0 0 6px 0; font-weight:bold;">Email Address</p>
                            <p style="color:#e5e5e5; font-size:16px; margin:0;">${email}</p>
                          </td>
                        </tr>

                        <tr>
                          <td style="padding-bottom:20px;">
                            <p style="color:#d4af37; font-size:11px; text-transform:uppercase; letter-spacing:0.1em; margin:0 0 6px 0; font-weight:bold;">Phone Number</p>
                            <p style="color:#e5e5e5; font-size:16px; margin:0;">${phone || "Not provided"}</p>
                          </td>
                        </tr>

                        <tr>
                          <td style="padding-bottom:20px;">
                            <p style="color:#d4af37; font-size:11px; text-transform:uppercase; letter-spacing:0.1em; margin:0 0 6px 0; font-weight:bold;">Service Interested</p>
                            <p style="color:#e5e5e5; font-size:16px; margin:0;">${service || "Not selected"}</p>
                          </td>
                        </tr>

                        <tr>
                          <td style="padding-bottom:10px;">
                            <p style="color:#d4af37; font-size:11px; text-transform:uppercase; letter-spacing:0.1em; margin:0 0 6px 0; font-weight:bold;">Message</p>
                            <p style="color:#e5e5e5; font-size:15px; line-height:1.6; margin:0; white-space:pre-wrap;">${message}</p>
                          </td>
                        </tr>
                      </table>

                    </td>
                  </tr>

                  <!-- Footer -->
                  <tr>
                    <td style="background-color:#0f0f0f; padding:20px 30px; text-align:center; border-top:1px solid #333;">
                      <p style="color:#666; font-size:12px; margin:0;">Received from nexgenbookpublishers.com</p>
                      <p style="color:#444; font-size:11px; margin:8px 0 0 0;">${new Date().toLocaleString()}</p>
                    </td>
                  </tr>

                </table>
              </td>
            </tr>
          </table>
        </body>
        </html>
      `,
    };

    // Verify connection + send. Email failure must not lose the lead when
    // it is already saved in the DB — see the catch below.
    let emailSent = false;
    try {
      await transporter.verify();
      await transporter.sendMail(mailOptions);
      emailSent = true;
    } catch (emailError: any) {
      // Email failed (e.g. the Gmail login is currently broken live).
      // If the lead is already saved in the DB, the request still succeeds
      // — never lose a lead because email fails. Otherwise keep the old
      // error behaviour.
      console.error("Contact email failed:", emailError.message || emailError);
      if (!savedToDb) {
        return NextResponse.json(
          { error: "Something went wrong sending your message. Please try again, or email us directly at hello@nextgenbookpublishers.com." },
          { status: 500 }
        );
      }
    }

    // Best-effort ntfy notification — never fails the request
    // (sendLeadNotification swallows its own errors).
    await sendLeadNotification({
      brand: "NextGen Book Publishers",
      type: "Contact form",
      name,
      email,
      phone,
      service,
      message,
    });

    return NextResponse.json(
      {
        success: true,
        message: emailSent
          ? "Email sent successfully"
          : "Message received — we'll be in touch soon.",
      },
      { status: 200 }
    );
  } catch (error: any) {
    console.error("Contact API Error:", error.message || error);
    // Generic message to the visitor: never leak the mail provider's
    // error text (it used to expose Gmail login failures).
    return NextResponse.json(
      { error: "Something went wrong sending your message. Please try again, or email us directly at hello@nextgenbookpublishers.com." },
      { status: 500 }
    );
  }
}