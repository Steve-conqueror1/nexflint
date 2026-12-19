"use server";

import { headers } from "next/headers";
import {
  cargoTypes,
  trapField,
  turnstileAction,
  weightUnits,
} from "@/lib/quote";
import { site } from "@/lib/site";

export type QuoteResult = "sent" | "invalid" | "robot" | "limit" | "failed";

// The domain verified in Resend.
const sender = "Nexflint website <website@quotes.nexflintlogistics.com>";

const limit = 5;
const limitWindow = 10 * 60 * 1000;
// Kept in memory, so each server instance counts separately. Turnstile is the
// main protection; this only slows down repeated requests.
const recentRequests = new Map<string, number[]>();

function overLimit(visitor: string) {
  const now = Date.now();
  for (const [key, times] of recentRequests) {
    const recent = times.filter((time) => now - time < limitWindow);
    if (recent.length) recentRequests.set(key, recent);
    else recentRequests.delete(key);
  }
  const times = recentRequests.get(visitor) ?? [];
  if (times.length >= limit) return true;
  recentRequests.set(visitor, [...times, now]);
  return false;
}

/** Accepts hostnames or full URLs, separated by commas. */
function allowedHostnames() {
  return (process.env.TURNSTILE_HOSTNAMES ?? "")
    .split(",")
    .map((entry) =>
      entry
        .trim()
        .toLowerCase()
        .replace(/^https?:\/\//, "")
        .replace(/[:/].*$/, ""),
    )
    .filter(Boolean);
}

async function passedTurnstile(
  token: FormDataEntryValue | null,
  ip: string | undefined,
) {
  const secret = process.env.TURNSTILE_SECRET;
  const hostnames = allowedHostnames();
  if (!secret || !hostnames.length) {
    console.error("TURNSTILE_SECRET or TURNSTILE_HOSTNAMES is not set");
    return false;
  }
  if (typeof token !== "string" || !token || token.length > 2048) return false;

  try {
    const response = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      {
        method: "POST",
        body: new URLSearchParams({
          secret,
          response: token,
          ...(ip && { remoteip: ip }),
        }),
        signal: AbortSignal.timeout(10_000),
      },
    );
    if (!response.ok) throw new Error(`status ${response.status}`);
    const result = await response.json();
    const passed =
      result.success === true &&
      result.action === turnstileAction &&
      hostnames.includes(result.hostname);
    if (!passed) {
      console.warn("Turnstile rejected a quote request", {
        errors: result["error-codes"],
        action: result.action,
        hostname: result.hostname,
      });
    }
    return passed;
  } catch (error) {
    console.error("Turnstile check failed", error);
    return false;
  }
}

export async function sendQuoteRequest(data: FormData): Promise<QuoteResult> {
  const value = (name: string) => {
    const entry = data.get(name);
    return typeof entry === "string" ? entry.trim().replace(/\s+/g, " ") : "";
  };

  if (value(trapField)) return "robot";

  const request = {
    pickup: value("pickup"),
    destination: value("destination"),
    cargo: value("cargo"),
    weight: value("weight"),
    unit: value("unit"),
    date: value("date"),
    name: value("name"),
    phone: value("phone"),
  };
  const { pickup, destination, cargo, weight, unit, date, name, phone } =
    request;
  if (
    !pickup ||
    !destination ||
    !name ||
    (phone.match(/\d/g) ?? []).length < 7 ||
    !cargoTypes.includes(cargo) ||
    !weightUnits.includes(unit) ||
    (weight && !(Number(weight) >= 0)) ||
    (date && !/^\d{4}-\d{2}-\d{2}$/.test(date)) ||
    Object.values(request).some((text) => text.length > 200)
  ) {
    return "invalid";
  }

  const ip = (await headers()).get("x-forwarded-for")?.split(",")[0].trim();
  if (!(await passedTurnstile(data.get("cf-turnstile-response"), ip))) {
    return "robot";
  }
  if (overLimit(ip ?? "unknown")) return "limit";

  if (!process.env.RESEND_API_KEY || !site.email) {
    console.error("RESEND_API_KEY or the site email is not set");
    return "failed";
  }
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: sender,
        to: site.email,
        subject: `Quote request: ${pickup} to ${destination}`,
        text: [
          "New quote request from the website.",
          "",
          `Name: ${name}`,
          `Phone: ${phone}`,
          "",
          `Pickup: ${pickup}`,
          `Destination: ${destination}`,
          `Cargo: ${cargo}`,
          `Weight: ${weight ? `${weight} ${unit}` : "Not given"}`,
          `Preferred date: ${date || "Not given"}`,
        ].join("\n"),
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!response.ok) {
      throw new Error(`status ${response.status}: ${await response.text()}`);
    }
    return "sent";
  } catch (error) {
    console.error("Quote request email failed", error);
    return "failed";
  }
}
