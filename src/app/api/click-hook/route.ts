import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

const ALLOWED_TYPES = new Set([
  "page_view",
  "whatsapp",
  "call",
  "email",
  "pricing",
  "contact",
  "questionnaire",
  "chat",
  "quote",
]);

const buckets = new Map<string, { count: number; resetAt: number }>();

function okFalse() {
  return NextResponse.json({ ok: false }, { status: 200 });
}

function clientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim().slice(0, 64);
  return (request.headers.get("x-real-ip") || "unknown").slice(0, 64);
}

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const bucket = buckets.get(ip);
  if (!bucket || bucket.resetAt <= now) {
    buckets.set(ip, { count: 1, resetAt: now + 60 * 1000 });
    return false;
  }
  bucket.count += 1;
  return bucket.count > 60;
}

function cleanText(value: unknown, max: number): string {
  if (typeof value !== "string") return "";
  return value.replace(/\s+/g, " ").trim().slice(0, max);
}

function cleanLabel(value: unknown): string {
  return cleanText(value, 80)
    .replace(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g, "email")
    .replace(/\+?\d[\d\s().-]{6,}\d/g, "phone")
    .slice(0, 80);
}

function cleanPath(value: unknown, max: number): string {
  const raw = cleanText(value, max);
  if (!raw) return "";
  if (raw === "tel" || raw === "mailto" || raw === "whatsapp" || raw === "chat") {
    return raw;
  }
  const lower = raw.toLowerCase();
  if (lower.startsWith("tel:")) return "tel";
  if (lower.startsWith("mailto:")) return "mailto";
  if (lower.includes("wa.me") || lower.includes("whatsapp")) return "whatsapp";
  try {
    const url = new URL(raw, "https://www.nextgenbookpublishers.com");
    return url.pathname.slice(0, max);
  } catch {
    return raw.split("?")[0].split("#")[0].slice(0, max);
  }
}

export async function POST(request: Request) {
  try {
    const ip = clientIp(request);
    if (rateLimited(ip)) return okFalse();

    const length = Number(request.headers.get("content-length") || 0);
    if (length > 4096) return okFalse();

    let body: Record<string, unknown>;
    try {
      body = (await request.json()) as Record<string, unknown>;
    } catch {
      return okFalse();
    }
    if (!body || typeof body !== "object") return okFalse();

    const clickType = cleanText(body.click_type, 32).toLowerCase();
    if (!ALLOWED_TYPES.has(clickType)) return okFalse();

    const pagePath = cleanPath(body.page_path, 200);
    if (!pagePath.startsWith("/")) return okFalse();

    const label = cleanLabel(body.label);
    const target = cleanPath(body.target, 200);
    const referrer = cleanText(body.referrer, 500);
    const sessionId = cleanText(body.session_id, 64).replace(
      /[^A-Za-z0-9-]/g,
      ""
    );

    const country = (
      request.headers.get("x-vercel-ip-country") ||
      request.headers.get("cf-ipcountry") ||
      ""
    )
      .trim()
      .slice(0, 8);
    const userAgent = (request.headers.get("user-agent") || "").slice(0, 300);

    const supabaseUrl = process.env.SUPABASE_URL;
    const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
    if (!supabaseUrl || !supabaseKey) {
      console.error("Click hook skipped: Supabase env vars not set.");
      return okFalse();
    }

    const supabase = createClient(supabaseUrl, supabaseKey);
    const { error } = await supabase.from("visitor_clicks").insert({
      brand: "NextGen",
      click_type: clickType,
      label: label || null,
      page_path: pagePath,
      target: target || null,
      referrer: referrer || null,
      session_id: sessionId || null,
      country: country || null,
      ip: ip === "unknown" ? null : ip,
      user_agent: userAgent || null,
    });

    if (error) {
      console.error("Click hook insert failed:", error.message);
      return okFalse();
    }

    return NextResponse.json({ ok: true }, { status: 200 });
  } catch (error) {
    console.error(
      "Click hook failed:",
      error instanceof Error ? error.message : "unknown error"
    );
    return okFalse();
  }
}
