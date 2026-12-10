'use client';

import { useEffect, useMemo } from 'react';

export function CalendlyEmbed({ url, onBooked }) {
  const allowedOrigin = useMemo(() => {
    try {
      return new URL(url).origin;
    } catch {
      return null;
    }
  }, [url]);

  useEffect(() => {
    if (!url || !allowedOrigin) return undefined;

    const handleMessage = (event) => {
      if (event.origin !== allowedOrigin) return;
      const data =
        typeof event.data === 'string'
          ? (() => {
              try {
                return JSON.parse(event.data);
              } catch {
                return null;
              }
            })()
          : event.data;

      if (data?.event === 'calendly.event_scheduled') onBooked?.();
    };

    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, [allowedOrigin, onBooked, url]);

  if (!url) {
    return (
      <div className="mt-3 rounded-xl border border-dashed border-[#e7e7ee] bg-[#fafafd] p-4 text-sm text-[#62626e]">
        Add your Calendly URL to the{' '}
        <code className="rounded bg-[#f0f0f4] px-1 py-0.5">ChatWidget</code> component to enable
        meeting bookings.
      </div>
    );
  }

  return (
    <div className="mt-3 overflow-hidden rounded-xl border border-[#e7e7ee] bg-white">
      <iframe
        title="Schedule a meeting"
        src={url}
        className="h-[520px] w-full border-0"
        loading="lazy"
        allow="camera; microphone; fullscreen; display-capture"
      />
    </div>
  );
}
