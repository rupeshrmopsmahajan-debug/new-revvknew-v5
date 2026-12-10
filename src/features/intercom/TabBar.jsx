'use client';

import { motion } from 'motion/react';
import { IconHome2, IconMessages } from '@tabler/icons-react';

const TABS = [
  { id: 'home', label: 'Home', Icon: IconHome2 },
  { id: 'messages', label: 'Messages', Icon: IconMessages },
];

export function TabBar({ view, onChange, unread = false }) {
  return (
    <nav
      aria-label="Widget sections"
      className="grid h-16 shrink-0 grid-cols-2 gap-1 border-t border-[#e7e7ee] bg-white px-2 py-1.5"
    >
      {TABS.map(({ id, label, Icon }) => {
        const active = view === id;
        return (
          <motion.button
            key={id}
            type="button"
            onClick={() => onChange(id)}
            whileTap={{ scale: 0.94 }}
            aria-current={active ? 'page' : undefined}
            className={`relative flex flex-col items-center justify-center gap-0.5 rounded-xl text-[11px] font-medium transition-colors outline-none focus-visible:ring-2 focus-visible:ring-[#c92d6a]/40 ${active ? 'text-[#c92d6a]' : 'text-[#92929d] hover:text-[#14141a]'}`}
          >
            {active && (
              <motion.span
                layoutId="chat-tab-pill"
                className="absolute inset-0 rounded-xl bg-[#fbe4ee]/80"
                transition={{ type: 'spring', stiffness: 600, damping: 40 }}
              />
            )}
            <span className="relative">
              <Icon size={21} stroke={active ? 2.2 : 1.8} />
              {id === 'messages' && unread && (
                <span
                  aria-label="Unread messages"
                  className="absolute -top-0.5 -right-1 h-2 w-2 rounded-full bg-[#c92d6a] ring-2 ring-white"
                />
              )}
            </span>
            <span className="relative">{label}</span>
          </motion.button>
        );
      })}
    </nav>
  );
}
