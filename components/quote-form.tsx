"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import { whatsappHref } from "@/lib/site";

const cargoTypes = [
  "General goods",
  "Pallets or cartons",
  "Full container (20 ft / 40 ft)",
  "Machinery or equipment",
  "Household goods",
  "Other",
];

function Field({
  label,
  required,
  className = "",
  children,
}: {
  label: string;
  required?: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <label
      className={`flex flex-col gap-1.5 text-[15px] font-bold ${className}`}
    >
      <span>
        {label}
        {required && (
          <span aria-hidden="true" className="text-[#b4361b]">
            {" "}
            *
          </span>
        )}
      </span>
      {children}
    </label>
  );
}

function buildMessage(data: FormData) {
  const value = (name: string) => String(data.get(name) ?? "").trim();
  const load = [
    `Pickup: ${value("pickup")}`,
    `Destination: ${value("destination")}`,
    `Cargo: ${value("cargo")}`,
    value("weight") && `Weight: ${value("weight")} ${value("unit")}`,
    value("date") && `Preferred date: ${value("date")}`,
  ].filter(Boolean);

  return [
    "Hello Nexflint, I'd like a quote.",
    "",
    ...load,
    "",
    `Name: ${value("name")}`,
    `Phone: ${value("phone")}`,
  ].join("\n");
}

const grid = "grid gap-[18px] lg:grid-cols-2 lg:gap-5";
const legend = "mb-3.5 text-[13px] font-extrabold text-muted";

/** There is no backend: submitting opens WhatsApp with the request filled in. */
export function QuoteForm() {
  const [result, setResult] = useState<{ url: string | null }>();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const url = whatsappHref(buildMessage(new FormData(event.currentTarget)));
    if (url) window.open(url, "_blank", "noopener,noreferrer");
    setResult({ url });
  }

  return (
    <form
      aria-labelledby="quote-title"
      onSubmit={handleSubmit}
      className="rounded-md border border-t-6 border-line border-t-marigold bg-white px-5 pt-6 pb-[26px] shadow-[0_10px_30px_rgb(20_38_75/0.08)] lg:px-10 lg:pt-9 lg:pb-10"
    >
      <h2 id="quote-title" className="display text-[23px] lg:text-[28px]">
        Your cargo details
      </h2>
      <p className="mt-2 text-[15px] text-muted">
        Fields marked * are required. It takes about a minute.
      </p>

      <fieldset className="mt-[26px]">
        <legend className={legend}>The load</legend>
        <div className={grid}>
          <Field label="Pickup location" required>
            <input
              className="field"
              name="pickup"
              required
              placeholder="Town, area or port"
              autoComplete="off"
            />
          </Field>
          <Field label="Destination" required>
            <input
              className="field"
              name="destination"
              required
              placeholder="Town, area or port"
              autoComplete="off"
            />
          </Field>
          <Field label="Cargo type" required>
            <select className="field" name="cargo" required defaultValue="">
              <option value="">Choose cargo type</option>
              {cargoTypes.map((type) => (
                <option key={type}>{type}</option>
              ))}
            </select>
          </Field>
          <Field label="Approximate weight">
            <span className="flex gap-2">
              <input
                className="field min-w-0 flex-1"
                name="weight"
                type="number"
                min="0"
                step="any"
                inputMode="decimal"
                placeholder="e.g. 500"
              />
              <select
                className="field max-w-[104px]"
                name="unit"
                aria-label="Weight unit"
              >
                <option>kg</option>
                <option>tonnes</option>
              </select>
            </span>
          </Field>
          <Field label="Preferred date" className="lg:col-span-2">
            <input className="field lg:max-w-80" name="date" type="date" />
          </Field>
        </div>
      </fieldset>

      <fieldset className="mt-7 border-t border-line pt-6">
        {/* Floated so the legend sits below the rule instead of on it. */}
        <legend className={`${legend} float-left w-full`}>
          How we reach you
        </legend>
        <div className={`${grid} clear-both`}>
          <Field label="Your name" required>
            <input className="field" name="name" required autoComplete="name" />
          </Field>
          <Field label="Phone number" required>
            <input
              className="field"
              name="phone"
              type="tel"
              required
              autoComplete="tel"
              placeholder="07XX XXX XXX"
            />
          </Field>
        </div>
      </fieldset>

      <button
        type="submit"
        className="btn btn-primary mt-[30px] min-h-[58px] w-full font-extrabold lg:text-lg"
      >
        Send My Quote Request →
      </button>

      <div role="status">
        {result && (
          <p className="mt-4 rounded-md bg-mist px-4 py-3 text-[15px] font-semibold">
            {result.url ? (
              <>
                Press send in WhatsApp to finish your request.{" "}
                <a
                  href={result.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline"
                >
                  WhatsApp didn&apos;t open? Try again
                </a>
              </>
            ) : (
              "Your request was not sent. Online quote requests aren't available yet."
            )}
          </p>
        )}
      </div>

      <p className="mt-3.5 text-center text-sm leading-normal text-muted">
        This opens WhatsApp with your details filled in. We&apos;ll call or
        WhatsApp you with a price. Your number is used only to reply to this
        request.
      </p>
    </form>
  );
}
