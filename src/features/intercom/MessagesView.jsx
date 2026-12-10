'use client';

import { motion } from 'motion/react';
import { IconChevronRight, IconSend } from '@tabler/icons-react';
import { Avatar } from './Avatar';

const rise = (index) => ({
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  transition: { delay: 0.04 + index * 0.05, duration: 0.26, ease: [0.22, 1, 0.36, 1] },
});

/** `threads`: [{ id, agent, name, preview, time, unread, status, onOpen }] */
export function MessagesView({ threads, onNew }) {
  return (
    <div className="relative flex h-full min-h-0 flex-col bg-white text-[#14141a]">
      <h2 className="px-5 pt-5 pb-3 text-xl font-semibold tracking-tight">Messages</h2>

      <ul
        className="min-h-0 flex-1 [scrollbar-width:none] space-y-2 overflow-y-auto overscroll-contain px-3 pb-24 [&::-webkit-scrollbar]:hidden"
        onWheel={(e) => e.stopPropagation()}
        onTouchMove={(e) => e.stopPropagation()}
      >
        {threads.map((thread, index) => (
          <motion.li key={thread.id} {...rise(index)}>
            <button
              type="button"
              onClick={thread.onOpen}
              className="group flex w-full items-center gap-3 rounded-2xl border border-[#e7e7ee] p-3 text-left transition-colors outline-none hover:bg-[#f7f7f9] focus-visible:ring-2 focus-visible:ring-[#c92d6a]/40"
            >
              <Avatar agent={thread.agent} size={40} />
              <span className="min-w-0 flex-1">
                <span className="flex items-center justify-between gap-2">
                  <span
                    className={`truncate text-sm ${thread.unread ? 'font-semibold' : 'font-medium'}`}
                  >
                    {thread.name}
                  </span>
                  <span className="shrink-0 text-[11px] text-[#92929d]">{thread.time}</span>
                </span>
                <span
                  className={`mt-0.5 block truncate text-xs ${thread.unread ? 'font-medium text-[#14141a]' : 'text-[#62626e]'}`}
                >
                  {thread.preview}
                </span>
                {thread.status && (
                  <span className="mt-1.5 inline-block rounded-full bg-[#f0f0f4] px-2 py-0.5 text-[10px] font-medium text-[#62626e]">
                    {thread.status}
                  </span>
                )}
              </span>
              {thread.unread ? (
                <span className="grid h-5 min-w-5 shrink-0 place-items-center rounded-full bg-[#c92d6a] px-1 text-[10px] font-semibold text-white">
                  1
                </span>
              ) : (
                <IconChevronRight
                  size={16}
                  className="shrink-0 text-[#92929d] transition-transform group-hover:translate-x-0.5"
                />
              )}
            </button>
          </motion.li>
        ))}
      </ul>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex justify-center bg-gradient-to-t from-white via-white/95 to-transparent px-4 pt-8 pb-4">
        <motion.button
          type="button"
          onClick={onNew}
          whileTap={{ scale: 0.96 }}
          className="pointer-events-auto inline-flex items-center gap-2 rounded-full bg-[#c92d6a] px-5 py-3 text-sm font-semibold text-white shadow-[0_8px_20px_-6px_rgba(201,45,106,0.55)] transition-colors outline-none hover:bg-[#ad2459] focus-visible:ring-2 focus-visible:ring-[#c92d6a]/50 focus-visible:ring-offset-2"
        >
          Ask a question
          <IconSend size={16} />
        </motion.button>
      </div>
    </div>
  );
}
