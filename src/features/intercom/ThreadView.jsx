'use client';

import { IconChevronLeft, IconX } from '@tabler/icons-react';
import { AGENTS } from './mockData';
import { Avatar } from './Avatar';
import { IconButton } from './IconButton';

const FACES = ['😞', '😕', '😐', '🙂', '😍'];

/** Read-only view of a previous (resolved) conversation. */
export function ThreadView({ thread, title, onBack, onClose, onNew }) {
  const person = AGENTS[thread.agent];
  const name = person?.ai ? title : person?.name;
  const role = person?.ai ? 'AI Agent' : person?.role;

  return (
    <div className="flex h-full min-h-0 flex-col bg-white text-[#14141a]">
      <header className="flex shrink-0 items-center gap-1 border-b border-[#e7e7ee] px-2 py-2.5">
        <IconButton label="Back to messages" onClick={onBack}>
          <IconChevronLeft size={20} />
        </IconButton>
        <Avatar agent={thread.agent} size={34} className="ml-0.5" />
        <div className="ml-1.5 min-w-0 leading-tight">
          <p className="truncate text-sm font-semibold tracking-tight">{name}</p>
          <p className="text-[11px] text-[#62626e]">
            {role} • {thread.resolved ? 'Resolved' : 'Message from our team'}
          </p>
        </div>
        <div className="ml-auto">
          <IconButton label="Close chat" onClick={onClose}>
            <IconX size={18} />
          </IconButton>
        </div>
      </header>

      <div
        className="min-h-0 flex-1 [scrollbar-width:none] space-y-4 overflow-y-auto overscroll-contain px-4 py-5 [&::-webkit-scrollbar]:hidden"
        onWheel={(e) => e.stopPropagation()}
        onTouchMove={(e) => e.stopPropagation()}
      >
        {thread.messages.map((message, index) =>
          message.role === 'user' ? (
            <div key={index} className="flex justify-end">
              <div className="max-w-[85%] rounded-2xl rounded-br-md bg-[#c92d6a] px-4 py-3 text-sm leading-relaxed text-white shadow-sm">
                {message.text}
              </div>
            </div>
          ) : (
            <div key={index} className="flex items-start gap-2.5">
              <Avatar agent={message.agent} size={32} className="mt-0.5" />
              <div className="max-w-[88%] min-w-0">
                <div className="rounded-2xl rounded-tl-md bg-[#f4f4f6] px-4 py-3 text-sm leading-relaxed text-[#292932]">
                  {message.text}
                </div>
              </div>
            </div>
          ),
        )}

        {thread.resolved && (
          <p className="pt-2 text-center text-xs text-[#92929d]">
            Resolved {thread.rating ? `· You rated this ${FACES[thread.rating - 1]}` : ''}
          </p>
        )}
      </div>

      <div className="shrink-0 border-t border-[#e7e7ee] p-3">
        <button
          type="button"
          onClick={onNew}
          className="w-full rounded-full bg-[#c92d6a] py-3 text-sm font-semibold text-white transition-colors hover:bg-[#ad2459] focus-visible:ring-2 focus-visible:ring-[#c92d6a]/50 focus-visible:ring-offset-2 focus-visible:outline-none"
        >
          {thread.resolved ? 'Ask a new question' : 'Reply to the team'}
        </button>
      </div>
    </div>
  );
}
