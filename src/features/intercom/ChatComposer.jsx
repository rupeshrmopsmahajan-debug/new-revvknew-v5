'use client';

import { useEffect, useRef, useState } from 'react';
import { IconArrowUp, IconBolt, IconMoodSmile } from '@tabler/icons-react';
import { cn } from '../../lib/cn';

const EMOJIS = [
  '😀',
  '😊',
  '😂',
  '🙂',
  '😍',
  '🤔',
  '😅',
  '😎',
  '🙏',
  '👍',
  '👎',
  '👏',
  '🙌',
  '🔥',
  '🎉',
  '💡',
  '❤️',
  '✅',
  '❌',
  '⚡',
  '📈',
  '📅',
  '📧',
  '🚀',
];

function IconToggle({ label, active, children, ...props }) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      aria-pressed={active}
      className={cn(
        'grid h-8 w-8 place-items-center rounded-full text-[#62626e] transition-colors outline-none hover:bg-[#f0f0f4] hover:text-[#14141a] focus-visible:ring-2 focus-visible:ring-[#c92d6a]/40 disabled:pointer-events-none disabled:opacity-40',
        active && 'bg-[#fbe4ee] text-[#c92d6a]',
      )}
      {...props}
    >
      {children}
    </button>
  );
}

export function ChatComposer({
  onSend,
  disabled,
  autoFocus = false,
  placeholder,
  inputMode = 'text',
  quickActions = [],
}) {
  const [value, setValue] = useState('');
  const [popover, setPopover] = useState(null); // 'emoji' | 'actions' | null
  const formRef = useRef(null);
  const textRef = useRef(null);
  const isEmail = inputMode === 'email';

  // Auto-expanding textarea.
  useEffect(() => {
    const el = textRef.current;
    if (!el || isEmail) return;
    el.style.height = 'auto';
    el.style.height = `${Math.min(el.scrollHeight, 120)}px`;
  }, [value, isEmail]);

  // Close popovers on outside click / Escape.
  useEffect(() => {
    if (!popover) return undefined;
    const onDown = (event) => {
      if (!formRef.current?.contains(event.target)) setPopover(null);
    };
    const onKey = (event) => event.key === 'Escape' && setPopover(null);
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [popover]);

  const canSend = !disabled && value.trim();

  const handleSubmit = (event) => {
    event?.preventDefault();
    if (!canSend) return;
    const accepted = onSend(value.trim());
    if (accepted !== false) {
      setValue('');
      setPopover(null);
    }
  };

  const insertEmoji = (emoji) => {
    setValue((current) => current + emoji);
    textRef.current?.focus();
  };

  const fieldClass =
    'min-w-0 flex-1 resize-none bg-transparent py-2 text-sm text-[#14141a] outline-none placeholder:text-[#92929d] disabled:cursor-not-allowed';

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      className="relative border-t border-[#e7e7ee] bg-white p-3"
    >
      {popover === 'emoji' && (
        <div
          role="dialog"
          aria-label="Emoji picker"
          className="absolute bottom-full left-3 z-10 mb-2 grid w-64 grid-cols-8 gap-0.5 rounded-2xl border border-[#e7e7ee] bg-white p-2 shadow-[0_12px_30px_-10px_rgba(20,20,26,0.3)]"
        >
          {EMOJIS.map((emoji) => (
            <button
              key={emoji}
              type="button"
              onClick={() => insertEmoji(emoji)}
              className="grid h-7 w-7 place-items-center rounded-lg text-base transition-colors hover:bg-[#f4f4f6]"
            >
              {emoji}
            </button>
          ))}
        </div>
      )}

      {popover === 'actions' && (
        <div
          role="menu"
          aria-label="Quick actions"
          className="absolute bottom-full left-3 z-10 mb-2 w-56 rounded-2xl border border-[#e7e7ee] bg-white p-1.5 shadow-[0_12px_30px_-10px_rgba(20,20,26,0.3)]"
        >
          {quickActions.map(({ label, Icon, run }) => (
            <button
              key={label}
              type="button"
              role="menuitem"
              onClick={() => {
                setPopover(null);
                run();
              }}
              className="flex w-full items-center gap-2.5 rounded-xl px-2.5 py-2 text-left text-sm text-[#292932] transition-colors hover:bg-[#f7f7f9]"
            >
              <span className="grid h-7 w-7 place-items-center rounded-lg bg-[#fbe4ee] text-[#c92d6a]">
                <Icon size={15} />
              </span>
              {label}
            </button>
          ))}
        </div>
      )}

      <div className="flex items-end gap-1 rounded-2xl border border-[#e7e7ee] bg-[#fafafd] p-1.5 pl-3 transition focus-within:border-[#c92d6a]/50 focus-within:ring-2 focus-within:ring-[#c92d6a]/10">
        {isEmail ? (
          <input
            ref={textRef}
            type="email"
            inputMode="email"
            autoComplete="email"
            autoFocus={autoFocus}
            value={value}
            onChange={(event) => setValue(event.target.value)}
            placeholder={placeholder ?? 'Ask a question…'}
            disabled={disabled}
            aria-label={placeholder ?? 'Type your message'}
            className={fieldClass}
          />
        ) : (
          <textarea
            ref={textRef}
            rows={1}
            autoFocus={autoFocus}
            value={value}
            onChange={(event) => setValue(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === 'Enter' && !event.shiftKey && !event.nativeEvent.isComposing) {
                event.preventDefault();
                handleSubmit();
              }
            }}
            placeholder={placeholder ?? 'Ask a question…'}
            disabled={disabled}
            aria-label={placeholder ?? 'Type your message'}
            className={fieldClass}
          />
        )}

        {!isEmail && (
          <div className="flex shrink-0 items-center">
            <IconToggle
              label="Quick actions"
              active={popover === 'actions'}
              disabled={disabled || !quickActions.length}
              onClick={() => setPopover(popover === 'actions' ? null : 'actions')}
            >
              <IconBolt size={18} />
            </IconToggle>
            <IconToggle
              label="Emoji"
              active={popover === 'emoji'}
              disabled={disabled}
              onClick={() => setPopover(popover === 'emoji' ? null : 'emoji')}
            >
              <IconMoodSmile size={18} />
            </IconToggle>
          </div>
        )}

        <button
          type="submit"
          disabled={!canSend}
          aria-label="Send message"
          className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-[#c92d6a] text-white transition hover:bg-[#ad2459] focus-visible:ring-2 focus-visible:ring-[#c92d6a]/50 focus-visible:ring-offset-2 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-40"
        >
          <IconArrowUp size={18} stroke={2.4} />
        </button>
      </div>
      <p className="mt-2 text-center text-[10px] text-[#92929d]">Powered by your support team</p>
    </form>
  );
}
