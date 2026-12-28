"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

type ClickType =
  | "page_view"
  | "whatsapp"
  | "call"
  | "email"
  | "pricing"
  | "contact"
  | "questionnaire"
  | "chat"
  | "quote";

function cleanLabel(raw: string): string {
  return raw
    .replace(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g, "email")
    .replace(/\+?\d[\d\s().-]{6,}\d/g, "phone")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 80);
}

function sessionId(): string {
  try {
    const key = "ng_click_session";
    let value = window.sessionStorage.getItem(key);
    if (!value) {
      value =
        typeof crypto !== "undefined" && "randomUUID" in crypto
          ? crypto.randomUUID()
          : `s${Date.now()}${Math.random().toString(36).slice(2, 12)}`;
      window.sessionStorage.setItem(key, value);
    }
    return value.slice(0, 64);
  } catch {
    return "";
  }
}

function sendEvent(
  clickType: ClickType,
  label: string,
  pagePath: string,
  target: string
) {
  const payload = JSON.stringify({
    click_type: clickType,
    label: label.slice(0, 80),
    page_path: pagePath.slice(0, 200),
    target: target.slice(0, 200),
    referrer: (document.referrer || "").slice(0, 500),
    session_id: sessionId(),
  });
  if (navigator.sendBeacon) {
    const blob = new Blob([payload], { type: "application/json" });
    if (navigator.sendBeacon("/api/click-hook", blob)) return;
  }
  void fetch("/api/click-hook", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: payload,
    keepalive: true,
  }).catch(() => undefined);
}

const seenPathsMemory = new Set<string>();

function markPathSeen(pagePath: string): boolean {
  if (seenPathsMemory.has(pagePath)) return false;
  seenPathsMemory.add(pagePath);
  try {
    const key = "ng_seen_paths";
    const raw = window.sessionStorage.getItem(key);
    const seen: string[] = raw ? (JSON.parse(raw) as string[]) : [];
    if (seen.includes(pagePath)) return false;
    seen.push(pagePath);
    window.sessionStorage.setItem(key, JSON.stringify(seen.slice(-100)));
  } catch {
    return true;
  }
  return true;
}

function classify(
  href: string,
  label: string,
  marker: string
): { type: ClickType; target: string } | null {
  const lowerHref = href.toLowerCase();
  const lowerLabel = label.toLowerCase();
  const lowerMarker = marker.toLowerCase();

  if (lowerHref.includes("wa.me") || lowerHref.includes("whatsapp")) {
    return { type: "whatsapp", target: "whatsapp" };
  }
  if (lowerHref.startsWith("tel:")) {
    return { type: "call", target: "tel" };
  }
  if (lowerHref.startsWith("mailto:")) {
    return { type: "email", target: "mailto" };
  }

  let path = "";
  if (href) {
    try {
      path = new URL(href, window.location.origin).pathname;
    } catch {
      path = "";
    }
  }
  const lowerPath = path.toLowerCase();

  if (lowerPath.includes("chat") || lowerMarker.includes("chat")) {
    return { type: "chat", target: path || "chat" };
  }
  if (lowerLabel.includes("quote")) {
    return { type: "quote", target: path };
  }
  if (lowerPath.includes("/questionnaire")) {
    return { type: "questionnaire", target: path };
  }
  if (lowerPath.includes("/pricing")) {
    return { type: "pricing", target: path };
  }
  if (lowerPath.includes("/contact")) {
    return { type: "contact", target: path };
  }

  if (!href) {
    if (lowerLabel.includes("whatsapp")) {
      return { type: "whatsapp", target: "whatsapp" };
    }
    if (lowerLabel.includes("call")) {
      return { type: "call", target: "tel" };
    }
    if (lowerLabel.includes("email")) {
      return { type: "email", target: "mailto" };
    }
    if (lowerLabel.includes("questionnaire")) {
      return { type: "questionnaire", target: "" };
    }
    if (
      lowerLabel.includes("pricing") ||
      lowerLabel.includes("prices") ||
      lowerLabel.includes("packages")
    ) {
      return { type: "pricing", target: "" };
    }
    if (lowerLabel.includes("contact")) {
      return { type: "contact", target: "" };
    }
    if (lowerLabel.includes("chat")) {
      return { type: "chat", target: "chat" };
    }
  }

  return null;
}

export default function ClickHook() {
  const pathname = usePathname();

  useEffect(() => {
    try {
      const pagePath = (pathname || window.location.pathname).slice(0, 200);
      if (!pagePath.startsWith("/")) return;
      if (!markPathSeen(pagePath)) return;
      sendEvent(
        "page_view",
        cleanLabel(document.title || ""),
        pagePath,
        pagePath
      );
    } catch {
      return;
    }
  }, [pathname]);

  useEffect(() => {
    const recent = new Map<string, number>();

    function onClick(event: MouseEvent) {
      try {
        const origin = event.target as HTMLElement | null;
        if (!origin || typeof origin.closest !== "function") return;
        const el = origin.closest(
          'a, button, [role="button"]'
        ) as HTMLElement | null;
        if (!el) return;

        const anchor = el.closest("a") as HTMLAnchorElement | null;
        const href = anchor ? anchor.getAttribute("href") || "" : "";
        const label = cleanLabel(
          el.getAttribute("aria-label") ||
            (el as HTMLElement).innerText ||
            el.textContent ||
            ""
        );
        const marker = `${el.id || ""} ${el.className || ""} ${
          el.getAttribute("data-action") || ""
        }`;

        const found = classify(href, label, marker);
        if (!found) return;

        const pagePath = window.location.pathname.slice(0, 200);
        const dedupeKey = `${found.type}|${label}|${found.target}|${pagePath}`;
        const now = Date.now();
        const last = recent.get(dedupeKey) || 0;
        if (now - last < 2000) return;
        recent.set(dedupeKey, now);

        sendEvent(found.type, label, pagePath, found.target);
      } catch {
        return;
      }
    }

    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  return null;
}
