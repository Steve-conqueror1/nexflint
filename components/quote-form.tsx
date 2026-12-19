"use client";

import { unstable_isUnrecognizedActionError } from "next/navigation";
import {
  useRef,
  useState,
  useTransition,
  type FormEvent,
  type ReactNode,
} from "react";
import { sendQuoteRequest, type QuoteResult } from "@/app/contact/actions";
import { Turnstile } from "@/components/turnstile";
import { cargoTypes, trapField, weightUnits } from "@/lib/quote";
import { site } from "@/lib/site";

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

// "outdated": the page was loaded before the latest deployment.
type Result = QuoteResult | "outdated";

const errors: Record<Exclude<Result, "sent">, string> = {
  invalid: "Your request was not sent. Check your details and try again.",
  robot:
    "Your request was not sent because the robot check didn't finish. Wait for it to show success, then try again.",
  limit:
    "Your request was not sent. You've sent several already, so wait 10 minutes and try again.",
  outdated:
    "Your request was not sent because this page is out of date. Refresh the page, then fill in the form again.",
  failed: `Your request was not sent because of a problem on our side. Try again, or email ${site.email}.`,
};

const card =
  "rounded-md border border-t-6 border-line border-t-marigold bg-white px-5 pt-6 pb-[26px] shadow-[0_10px_30px_rgb(20_38_75/0.08)] lg:px-10 lg:pt-9 lg:pb-10";
const grid = "grid gap-[18px] lg:grid-cols-2 lg:gap-5";
const legend = "mb-3.5 text-[13px] font-extrabold text-muted";

export function QuoteForm() {
  const [result, setResult] = useState<Result>();
  const [pending, startTransition] = useTransition();
  const resetTurnstile = useRef<(() => void) | null>(null);

  // Not the form's `action`, because React would clear the fields on failure.
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    const data = new FormData(event.currentTarget);
    setResult(undefined);
    if (!data.get("cf-turnstile-response")) {
      setResult("robot");
      return;
    }
    startTransition(async () => {
      const outcome = await sendQuoteRequest(data).catch((error): Result =>
        unstable_isUnrecognizedActionError(error) ? "outdated" : "failed",
      );
      // Each Turnstile token works once, so a retry needs a new one.
      if (outcome !== "sent") resetTurnstile.current?.();
      startTransition(() => setResult(outcome));
    });
  }

  if (result === "sent") {
    return (
      <div className={card}>
        <h2
          ref={(heading) => heading?.focus()}
          tabIndex={-1}
          className="display text-[23px] outline-none lg:text-[28px]"
        >
          Your request has been sent
        </h2>
        <p className="mt-2 text-body">
          We&apos;ll call or WhatsApp you with a price.
        </p>
        <button
          type="button"
          onClick={() => setResult(undefined)}
          className="btn btn-outline mt-6"
        >
          Send another request
        </button>
      </div>
    );
  }

  return (
    <form
      aria-labelledby="quote-title"
      method="post"
      onSubmit={handleSubmit}
      className={card}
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
                {weightUnits.map((unit) => (
                  <option key={unit}>{unit}</option>
                ))}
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

      <div aria-hidden="true" className="absolute -left-[9999px]">
        <label>
          Leave this empty
          <input name={trapField} tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <Turnstile resetRef={resetTurnstile} />

      <button
        type="submit"
        aria-disabled={pending}
        className="btn btn-primary mt-5 min-h-[58px] w-full font-extrabold aria-disabled:cursor-wait aria-disabled:opacity-70 lg:text-lg"
      >
        {pending ? "Sending…" : "Send My Quote Request →"}
      </button>

      <div role="status">
        {result && (
          <p className="mt-4 rounded-md bg-mist px-4 py-3 text-[15px] font-semibold">
            {errors[result]}
          </p>
        )}
      </div>

      <p className="mt-3.5 text-center text-sm leading-normal text-muted">
        We&apos;ll call or WhatsApp you with a price. Your number is used only to
        reply to this request.
      </p>
    </form>
  );
}
