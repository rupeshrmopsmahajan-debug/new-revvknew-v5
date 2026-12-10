'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { motion } from 'motion/react';
import { IconUserCircle } from '@tabler/icons-react';
import { Avatar } from './Avatar';
import { CalendlyEmbed } from './CalendlyEmbed';
import { TALK_TO_PERSON } from './chat-flow';

const FACES = ['😞', '😕', '😐', '🙂', '😍'];

const pop = {
  initial: { opacity: 0, y: 8, scale: 0.98 },
  animate: { opacity: 1, y: 0, scale: 1 },
  transition: { duration: 0.2, ease: [0.22, 1, 0.36, 1] },
};

export function TypingIndicator({ agent = 'fin' }) {
  return (
    <div className="flex items-start gap-2.5">
      <Avatar agent={agent} size={32} className="mt-0.5" />
      <div
        className="flex items-center gap-1.5 rounded-2xl rounded-tl-md bg-[#f4f4f6] px-4 py-3"
        role="status"
        aria-label="Assistant is typing"
      >
        {[0, 150, 300].map((delay) => (
          <span
            key={delay}
            style={{ animationDelay: `${delay}ms` }}
            className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#92929d]"
          />
        ))}
      </div>
    </div>
  );
}

function QuickReplies({ answers, onChoose, disabled }) {
  if (!answers?.length) return null;
  return (
    <div className="mt-3 flex flex-wrap gap-2">
      {answers.map((answer) => (
        <button
          key={answer}
          type="button"
          onClick={() => onChoose(answer)}
          disabled={disabled}
          className="rounded-full border border-[#c92d6a]/35 bg-white px-3.5 py-2 text-left text-xs font-medium text-[#c92d6a] transition hover:border-[#c92d6a] hover:bg-[#fff7fa] focus-visible:ring-2 focus-visible:ring-[#c92d6a]/40 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50"
        >
          {answer}
        </button>
      ))}
    </div>
  );
}

function Feedback({ message, isCurrent, onFeedback, onChoose, busy }) {
  return (
    <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-[#62626e]">
      {!message.feedback ? null : message.helpful ? (
        <span>
          {message.helpful === 'up'
            ? 'Thanks for the feedback 👍'
            : 'Thanks, sorry that missed the mark.'}
        </span>
      ) : (
        <>
          <span>Was this helpful?</span>
          {[
            ['up', '👍', 'Yes, this was helpful'],
            ['down', '👎', 'No, this was not helpful'],
          ].map(([value, emoji, label]) => (
            <button
              key={value}
              type="button"
              aria-label={label}
              disabled={busy}
              onClick={() => onFeedback(message.id, value)}
              className="grid h-7 w-7 place-items-center rounded-full border border-[#e7e7ee] bg-white text-sm transition-colors hover:border-[#c92d6a]/40 hover:bg-[#fff7fa] focus-visible:ring-2 focus-visible:ring-[#c92d6a]/40 focus-visible:outline-none disabled:opacity-50"
            >
              {emoji}
            </button>
          ))}
        </>
      )}
      {isCurrent && message.canEscalate && (
        <button
          type="button"
          disabled={busy}
          onClick={() => onChoose(TALK_TO_PERSON)}
          className="inline-flex items-center gap-1.5 rounded-full border border-[#e7e7ee] bg-white px-3 py-1.5 font-medium text-[#292932] transition hover:border-[#c92d6a]/40 hover:text-[#c92d6a] focus-visible:ring-2 focus-visible:ring-[#c92d6a]/40 focus-visible:outline-none disabled:opacity-50"
        >
          <IconUserCircle size={14} />
          Talk to a person
        </button>
      )}
    </div>
  );
}

function CsatCard({ message, onRate }) {
  const rated = message.rating != null;
  return (
    <div className="mt-3 rounded-2xl border border-[#e7e7ee] bg-white p-3.5 shadow-sm">
      <p className="text-xs font-semibold tracking-wider text-[#62626e] uppercase">
        Rate this conversation
      </p>
      {rated ? (
        <p className="mt-2 text-sm text-[#292932]">
          <span className="mr-1.5 text-lg">{FACES[message.rating - 1]}</span>
          You rated this {message.rating} out of 5. Thank you!
        </p>
      ) : (
        <div
          className="mt-2 flex justify-between gap-1"
          role="radiogroup"
          aria-label="Rate from 1 to 5"
        >
          {FACES.map((face, index) => (
            <button
              key={face}
              type="button"
              role="radio"
              aria-checked="false"
              aria-label={`${index + 1} out of 5`}
              onClick={() => onRate(message.id, index + 1)}
              className="grid h-10 w-10 place-items-center rounded-full text-2xl transition-colors hover:bg-[#fbe4ee] focus-visible:ring-2 focus-visible:ring-[#c92d6a]/40 focus-visible:outline-none"
            >
              {face}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export function ChatMessages({
  messages,
  typing,
  streaming,
  agent,
  nodeKey,
  calendlyUrl,
  onChoose,
  onRestart,
  onBooked,
  onFeedback,
  onRate,
}) {
  const bottomRef = useRef(null);
  const busy = typing || streaming;
  const currentAssistantId = [...messages]
    .reverse()
    .find((message) => message.role === 'assistant')?.id;

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [messages, typing]);

  return (
    <div
      className="min-h-0 flex-1 [scrollbar-width:none] overflow-y-auto overscroll-contain bg-white px-4 py-5 [&::-webkit-scrollbar]:hidden"
      onWheel={(e) => e.stopPropagation()}
      onTouchMove={(e) => e.stopPropagation()}
      aria-live="polite"
    >
      <div className="flex flex-col gap-4">
        {messages.map((message) => {
          if (message.role === 'user') {
            return (
              <motion.div key={message.id} {...pop} className="flex flex-col items-end">
                {message.text && (
                  <div className="max-w-[85%] rounded-2xl rounded-br-md bg-[#c92d6a] px-4 py-3 text-sm leading-relaxed whitespace-pre-line text-white shadow-sm">
                    {message.text}
                  </div>
                )}
              </motion.div>
            );
          }

          const isCurrent = message.id === currentAssistantId && message.key === nodeKey;
          const settled = !message.streaming;

          return (
            <motion.div key={message.id} {...pop} className="flex items-start gap-2.5">
              <Avatar agent={message.agent} size={32} className="mt-0.5" />
              <div className="max-w-[88%] min-w-0">
                {message.text !== '' && (
                  <div className="rounded-2xl rounded-tl-md bg-[#f4f4f6] px-4 py-3 text-sm leading-relaxed whitespace-pre-line text-[#292932]">
                    {message.text}
                    {message.streaming && (
                      <span className="ml-0.5 inline-block h-3.5 w-0.5 animate-pulse bg-[#c92d6a] align-middle" />
                    )}
                  </div>
                )}

                {settled && (message.feedback || (isCurrent && message.canEscalate)) && (
                  <Feedback
                    message={message}
                    isCurrent={isCurrent}
                    onFeedback={onFeedback}
                    onChoose={onChoose}
                    busy={busy}
                  />
                )}

                {message.kind === 'csat' && <CsatCard message={message} onRate={onRate} />}

                {isCurrent && settled && (
                  <QuickReplies answers={message.answers} onChoose={onChoose} disabled={busy} />
                )}

                {isCurrent && message.links?.length > 0 && (
                  <div className="mt-3 flex flex-col gap-2">
                    {message.links.map((link) => (
                      <Link
                        key={link.href}
                        href={link.href}
                        className="inline-flex w-fit items-center rounded-lg border border-[#e7e7ee] bg-white px-3 py-2 text-xs font-medium text-[#c92d6a] transition hover:border-[#c92d6a]/40 hover:bg-[#fff7fa]"
                      >
                        {link.label}{' '}
                        <span className="ml-1" aria-hidden="true">
                          ↗
                        </span>
                      </Link>
                    ))}
                  </div>
                )}

                {isCurrent && message.type === 'calendly' && (
                  <CalendlyEmbed url={calendlyUrl} onBooked={onBooked} />
                )}

                {isCurrent && message.isFinal && (
                  <button
                    type="button"
                    onClick={onRestart}
                    className="mt-3 rounded-full bg-[#c92d6a] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#ad2459] focus-visible:ring-2 focus-visible:ring-[#c92d6a]/50 focus-visible:ring-offset-2 focus-visible:outline-none"
                  >
                    Start over
                  </button>
                )}
              </div>
            </motion.div>
          );
        })}

        {typing && <TypingIndicator agent={agent} />}
        <div ref={bottomRef} />
      </div>
    </div>
  );
}

export function ChatSkeleton() {
  return (
    <div className="min-h-0 flex-1 space-y-5 overflow-hidden bg-white px-4 py-6">
      <div className="flex items-start gap-2.5">
        <div className="h-8 w-8 animate-pulse rounded-full bg-[#fbe4ee]" />
        <div className="w-3/4 space-y-2 rounded-2xl bg-[#f4f4f6] p-4">
          <div className="h-3 w-4/5 animate-pulse rounded bg-[#e7e7ee]" />
          <div className="h-3 w-full animate-pulse rounded bg-[#e7e7ee]" />
          <div className="h-3 w-2/3 animate-pulse rounded bg-[#e7e7ee]" />
        </div>
      </div>
      <div className="ml-auto h-10 w-2/5 animate-pulse rounded-2xl bg-[#fbe4ee]" />
    </div>
  );
}
