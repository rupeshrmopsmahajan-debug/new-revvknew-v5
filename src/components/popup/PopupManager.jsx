'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { PopupBanner } from './PopupBanner';

const DISMISSED_KEY = 'popup_dismissed';
const VISITOR_KEY = 'popup_visitor_id';

function getVisitorId() {
  try {
    let id = localStorage.getItem(VISITOR_KEY);
    if (!id) {
      id = crypto.randomUUID();
      localStorage.setItem(VISITOR_KEY, id);
    }
    return id;
  } catch {
    return null;
  }
}

function getDismissed() {
  try {
    return JSON.parse(localStorage.getItem(DISMISSED_KEY) || '[]');
  } catch {
    return [];
  }
}

/**
 * Props
 *  firstDelay  – ms before the 1st banner appears after page load (default 10s)
 *  nextDelay   – ms between closing a banner and the next one (default 50s)
 *  endpoint    – API url that returns the active popups
 */
export function PopupManager({
  firstDelay = 10_000,
  nextDelay = 50_000,
  endpoint = '/api/popups',
}) {
  const [queue, setQueue] = useState([]);
  const [current, setCurrent] = useState(null);
  const shownCount = useRef(0);
  const visitorId = useRef(null);

  const track = useCallback((popupId, type) => {
    fetch('/api/popups/popup-events', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ popupId, type, visitorId: visitorId.current }),
      keepalive: true,
    }).catch(() => {});
  }, []);

  // 1) load popups once, skip ones this visitor already closed
  useEffect(() => {
    visitorId.current = getVisitorId();
    const dismissed = getDismissed();

    fetch(endpoint)
      .then((r) => (r.ok ? r.json() : []))
      .then((list) => setQueue(list.filter((p) => !dismissed.includes(p.id))))
      .catch(() => {});
  }, [endpoint]);

  // 2) schedule the next banner whenever nothing is on screen
  useEffect(() => {
    if (current || queue.length === 0) return;

    const delay = shownCount.current === 0 ? firstDelay : nextDelay;
    const timer = setTimeout(() => {
      shownCount.current += 1;
      setCurrent(queue[0]);
    }, delay);

    return () => clearTimeout(timer);
  }, [queue, current, firstDelay, nextDelay]);

  // 3) track VIEW when a banner appears
  useEffect(() => {
    if (current) track(current.id, 'VIEW');
  }, [current, track]);

  const handleClose = useCallback(() => {
    if (!current) return;
    track(current.id, 'CLOSE');
    try {
      localStorage.setItem(DISMISSED_KEY, JSON.stringify([...getDismissed(), current.id]));
    } catch {}
    setQueue((q) => q.filter((p) => p.id !== current.id));
    setCurrent(null); // effect above schedules the next one after `nextDelay`
  }, [current, track]);

  const handleCta = useCallback(() => {
    if (!current?.redirectUrl) return;
    track(current.id, 'CLICK');
    const url = current.redirectUrl;
    if (url.startsWith('/')) window.location.assign(url);
    else window.open(url, '_blank', 'noopener,noreferrer');
  }, [current, track]);

  const handleLead = useCallback(
    async (data) => {
      try {
        const res = await fetch('/api/popups/popup-leads', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ popupId: current.id, ...data }),
        });
        if (res.ok) {
          track(current.id, 'CLICK'); // submit counts as conversion
          return { ok: true };
        }
        const json = await res.json().catch(() => ({}));
        return {
          ok: false,
          message:
            res.status === 409
              ? 'You have already submitted this form.'
              : json.error || 'Something went wrong.',
        };
      } catch {
        return { ok: false, message: 'Network error. Try again.' };
      }
    },
    [current, track],
  );

  if (!current) return null;

  return (
    <PopupBanner
      key={current.id}
      popup={current}
      onClose={handleClose}
      onCtaClick={handleCta}
      onSubmitLead={handleLead}
    />
  );
}
