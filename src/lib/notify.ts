// Free ntfy.sh notifications for new leads.
//
// Uses NTFY_TOPIC from env (a secret topic the user subscribes to in the
// free ntfy app on their phone). No account, no server, no webhook setup.
// When the var is not set or is invalid, notifications are skipped with a
// console.warn (never logging the value) so a missing topic is visible in
// server logs instead of failing silently — the form flow never depends on
// ntfy. This helper NEVER throws: every failure is
// logged and swallowed, so an ntfy outage can never break a lead submission.
//
// PRIVACY RULE (user, Dec 9): the ntfy message carries ONLY the brand,
// the lead type, and the time — e.g. "New lead — NextGen Book Publishers
// — Contact form — 21:05". NEVER put a name, email, phone, service, or
// message text in an ntfy message. The full lead details go by EMAIL to
// Kelley Jackson and the seller Ryan (see the contact route).

export type LeadNotification = {
  brand: string;
  type: string;
  // Accepted for call-site compatibility only. These personal fields are
  // NEVER sent to ntfy (privacy rule above) — the helper ignores them.
  name?: string | null;
  email?: string | null;
  phone?: string | null;
  service?: string | null;
  message?: string | null;
};

const NTFY_TIMEOUT_MS = 8000;

// Lead-type label as the user wants it shown in the ping.
const TYPE_LABELS: Record<string, string> = {
  Contact: "Contact form",
  "Contact form": "Contact form",
  Questionnaire: "Questionnaire",
  Booking: "Booking",
  Popup: "Popup",
  Security: "Security alert",
};

// Time in the user's local clock (Pakistan) — the phone ping reads e.g. 21:05.
function pkTime(): string {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Karachi",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(new Date());
}

export async function sendLeadNotification(
  lead: LeadNotification
): Promise<void> {
  const topic = process.env.NTFY_TOPIC;

  // Not configured yet — warn (without logging any value) so the missing
  // topic shows up in server logs instead of skipping silently.
  if (!topic) {
    console.warn(
      "ntfy notification skipped: NTFY_TOPIC is not set in the environment"
    );
    return;
  }
  if (!/^[A-Za-z0-9_-]+$/.test(topic)) {
    console.warn(
      "ntfy notification skipped: NTFY_TOPIC is set but invalid (allowed characters: letters, digits, underscore, hyphen)"
    );
    return;
  }

  try {
    const typeLabel = TYPE_LABELS[lead.type] ?? lead.type;
    const title =
      lead.type === "Security"
        ? `Security alert — ${lead.brand}`
        : `New lead — ${lead.brand}`;
    const body = `${typeLabel} — ${pkTime()}`;

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), NTFY_TIMEOUT_MS);
    try {
      const res = await fetch(`https://ntfy.sh/${encodeURIComponent(topic)}`, {
        method: "POST",
        headers: {
          Title: title,
          Priority: "high",
          Tags: "briefcase",
        },
        body,
        signal: controller.signal,
      });

      if (!res.ok) {
        const detail = await res.text().catch(() => "");
        console.error(
          "ntfy notification failed:",
          res.status,
          detail.slice(0, 200)
        );
      }
    } finally {
      clearTimeout(timeout);
    }
  } catch (error: any) {
    console.error(
      "ntfy notification failed:",
      error?.message || error
    );
  }
}
