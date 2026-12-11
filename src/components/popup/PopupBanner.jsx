'use client';

import { useEffect, useState } from 'react';

const SIZE_STYLES = {
  SMALL: 'bottom-4 right-4 w-[calc(100%-2rem)] max-w-sm',
  MEDIUM: 'left-1/2 top-1/2 w-[calc(100%-2rem)] max-w-md -translate-x-1/2 -translate-y-1/2',
  LARGE: 'left-1/2 top-1/2 w-[calc(100%-2rem)] max-w-2xl -translate-x-1/2 -translate-y-1/2',
};

export function PopupBanner({ popup, onClose, onCtaClick, onSubmitLead }) {
  const [visible, setVisible] = useState(false);
  const [email, setEmail] = useState('');
  const [jobTitle, setJobTitle] = useState('');
  const [status, setStatus] = useState('idle'); // idle | loading | success | error
  const [errorMsg, setErrorMsg] = useState('');

  const isModal = popup.size !== 'SMALL';
  const isLarge = popup.size === 'LARGE';

  // fade-in
  useEffect(() => {
    const id = requestAnimationFrame(() => setVisible(true));
    return () => cancelAnimationFrame(id);
  }, []);

  // close on Escape
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus('loading');
    setErrorMsg('');
    const res = await onSubmitLead({ workEmail: email, jobTitle });
    if (res.ok) setStatus('success');
    else {
      setStatus('error');
      setErrorMsg(res.message);
    }
  }

  return (
    <>
      {isModal && (
        <div
          onClick={onClose}
          className={`fixed inset-0 z-90 bg-black/50 transition-opacity duration-300 ${
            visible ? 'opacity-100' : 'opacity-0'
          }`}
        />
      )}

      <div
        role="dialog"
        aria-modal={isModal}
        aria-label={popup.title}
        className={`fixed z-95 overflow-hidden rounded-lg border border-border bg-card text-card-foreground shadow-xl transition-all duration-300 ${
          SIZE_STYLES[popup.size] ?? SIZE_STYLES.SMALL
        } ${visible ? 'opacity-100' : 'translate-y-2 opacity-0'}`}
      >
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute top-3 right-3 z-10 flex size-8 items-center justify-center rounded-full bg-background/80 text-foreground backdrop-blur transition hover:bg-muted"
        >
          ✕
        </button>

        <div className={isLarge ? 'grid md:grid-cols-2' : ''}>
          {popup.imageUrl && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={popup.imageUrl}
              alt=""
              className={`w-full object-cover ${isLarge ? 'h-48 md:h-full' : 'h-36'}`}
            />
          )}

          <div className="space-y-3 p-5 sm:p-6">
            <h3 className="card-title pr-8">{popup.title}</h3>
            <p className="card-text">{popup.description}</p>

            {popup.hasForm ? (
              status === 'success' ? (
                <p className="rounded-md bg-accent px-3 py-2 text-sm font-medium text-accent-foreground">
                  Thanks! We&apos;ll be in touch soon.
                </p>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-2">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Work email"
                    className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm outline-none focus:border-ring"
                  />
                  <input
                    type="text"
                    required
                    value={jobTitle}
                    onChange={(e) => setJobTitle(e.target.value)}
                    placeholder="Job title"
                    className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm outline-none focus:border-ring"
                  />
                  {status === 'error' && <p className="text-xs text-destructive">{errorMsg}</p>}
                  <button
                    type="submit"
                    disabled={status === 'loading'}
                    className="w-full rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition hover:opacity-90 disabled:opacity-60"
                  >
                    {status === 'loading' ? 'Sending…' : 'Submit'}
                  </button>
                </form>
              )
            ) : (
              popup.redirectUrl && (
                <button
                  onClick={onCtaClick}
                  className="rounded-full bg-primary px-5 py-2 text-sm font-medium text-primary-foreground transition hover:opacity-90"
                >
                  Learn more
                </button>
              )
            )}
          </div>
        </div>
      </div>
    </>
  );
}
