// Free Discord notifications for new leads.
//
// Uses DISCORD_WEBHOOK_URL from env (webhook from a private Discord server
// channel). Discord works in Pakistan (Telegram is blocked there). When the
// var is not set, notifications are skipped silently — the form flow never
// depends on Discord. This helper NEVER throws: every failure is logged and
// swallowed, so a Discord outage can never break a lead submission.

export type LeadNotification = {
  brand: string;
  type: string;
  name?: string | null;
  email?: string | null;
  phone?: string | null;
  service?: string | null;
  message?: string | null;
};

const DISCORD_TIMEOUT_MS = 8000;
const MAX_MESSAGE_CHARS = 1800; // Discord message content limit is 2000.

export async function sendLeadNotification(
  lead: LeadNotification
): Promise<void> {
  const webhookUrl = process.env.DISCORD_WEBHOOK_URL;

  // Not configured yet — skip silently.
  if (!webhookUrl) {
    return;
  }
  if (
    !webhookUrl.startsWith("https://discord.com/api/webhooks/") &&
    !webhookUrl.startsWith("https://discordapp.com/api/webhooks/")
  ) {
    return;
  }

  try {
    const lines = [
      `New ${lead.type} — ${lead.brand}`,
      ``,
      `Name: ${lead.name || "Not provided"}`,
      `Email: ${lead.email || "Not provided"}`,
      `Phone: ${lead.phone || "Not provided"}`,
      `Service: ${lead.service || "Not selected"}`,
      ``,
      `Message:`,
      `${lead.message || ""}`,
    ];

    const text = lines.join("\n").slice(0, MAX_MESSAGE_CHARS);

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), DISCORD_TIMEOUT_MS);
    try {
      const res = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content: text }),
        signal: controller.signal,
      });

      if (!res.ok) {
        const detail = await res.text().catch(() => "");
        console.error(
          "Discord notification failed:",
          res.status,
          detail.slice(0, 200)
        );
      }
    } finally {
      clearTimeout(timeout);
    }
  } catch (error: any) {
    console.error(
      "Discord notification failed:",
      error?.message || error
    );
  }
}
