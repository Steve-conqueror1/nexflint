"use client";

import Script from "next/script";
import { useEffect, useRef, useState, type RefObject } from "react";
import { turnstileAction, turnstileSiteKey } from "@/lib/quote";

declare global {
  interface Window {
    turnstile?: {
      render: (
        container: HTMLElement,
        options: Record<string, unknown>,
      ) => string | undefined;
      reset: (widgetId: string) => void;
      remove: (widgetId: string) => void;
    };
  }
}

/**
 * Cloudflare's robot check. It adds a hidden `cf-turnstile-response` field to
 * the surrounding form. Tokens work once: call resetRef.current() after use.
 */
export function Turnstile({
  resetRef,
}: {
  resetRef: RefObject<(() => void) | null>;
}) {
  const container = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const { turnstile } = window;
    const element = container.current;
    if (!ready || !turnstile || !element) return;
    const widgetId = turnstile.render(element, {
      sitekey: turnstileSiteKey,
      action: turnstileAction,
      theme: "light",
      // The flexible widget needs at least 300px.
      size: element.offsetWidth < 300 ? "compact" : "flexible",
    });
    if (!widgetId) return;
    resetRef.current = () => turnstile.reset(widgetId);
    return () => {
      resetRef.current = null;
      turnstile.remove(widgetId);
    };
  }, [ready, resetRef]);

  return (
    <>
      <Script
        src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
        onReady={() => setReady(true)}
      />
      <div ref={container} className="mt-7 min-h-[65px]" />
    </>
  );
}
