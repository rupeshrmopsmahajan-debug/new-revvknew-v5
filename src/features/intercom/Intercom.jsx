'use client';

import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { cn } from '../../lib/cn';
import { AGENTS, PAST_THREADS } from './mockData';
import { HOME } from './chat-flow';
import { previewOf, timeAgo } from './utils';
import { useChat } from './useChat';
import { ChatView } from './ChatView';
import { HomeView } from './HomeView';
import { MessagesView } from './MessagesView';
import { TabBar } from './TabBar';
import { ThreadView } from './ThreadView';

const TAB_VIEWS = ['home', 'messages'];

function LauncherIcon({ open }) {
  const base = 'absolute inset-0 h-full w-full transition-all duration-300 ease-out';
  return (
    <span className="relative block h-7 w-7">
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        className={cn(base, open ? 'scale-50 rotate-90 opacity-0' : 'opacity-100')}
      >
        <path
          fill="currentColor"
          d="M5 2.5h14A3.5 3.5 0 0 1 22.5 6v9a3.5 3.5 0 0 1-3.5 3.5H10L5.5 22v-3.5A3.5 3.5 0 0 1 1.5 15V6A3.5 3.5 0 0 1 5 2.5z"
        />
        <path
          d="M7 11.2c1.2 1.9 2.9 2.8 5 2.8s3.8-.9 5-2.8"
          fill="none"
          stroke="#c92d6a"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        className={cn(base, open ? 'opacity-100' : 'scale-50 -rotate-90 opacity-0')}
      >
        <path
          d="M6 9l6 6 6-6"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}

/**
 * Complete floating chat widget: Home and Messages tabs.
 * Pass a full Calendly event URL to enable the meeting-booking step.
 */
export function Intercom({ title = 'RevKnew Assistant', calendlyUrl = '', className }) {
  const chat = useChat();
  const [open, setOpen] = useState(false);
  const [view, setView] = useState('home');
  const [expanded, setExpanded] = useState(false);
  const [chatOrigin, setChatOrigin] = useState('home');
  const [threadId, setThreadId] = useState(null);
  const [readThreads, setReadThreads] = useState(
    () => new Set(PAST_THREADS.filter((thread) => !thread.unread).map((thread) => thread.id)),
  );
  const [, setTick] = useState(0);

  // Keep "2m ago" labels fresh while the widget is open.
  useEffect(() => {
    if (!open) return undefined;
    const id = window.setInterval(() => setTick((value) => value + 1), 30000);
    return () => window.clearInterval(id);
  }, [open]);

  const unread = PAST_THREADS.some((thread) => !readThreads.has(thread.id));

  const closeWidget = () => {
    setOpen(false);
    setExpanded(false);
  };

  const changeTab = (next) => {
    setView(next);
  };

  const openChat = (origin) => {
    setChatOrigin(origin);
    setView('chat');
  };

  const startNewChat = (origin) => {
    chat.restart();
    openChat(origin);
  };

  const chooseTopic = (answer) => {
    chat.startWith(answer);
    openChat('home');
  };

  const openThread = (id) => {
    setReadThreads((current) => new Set(current).add(id));
    setThreadId(id);
    setView('thread');
  };

  const thread = PAST_THREADS.find((item) => item.id === threadId);
  const sortedPast = useMemo(() => [...PAST_THREADS].sort((a, b) => b.updatedAt - a.updatedAt), []);

  const nameOf = (agent) => (AGENTS[agent]?.ai ? title : (AGENTS[agent]?.name ?? title));

  const messageThreads = [
    ...(chat.hasStarted
      ? [
          {
            id: 'current',
            agent: chat.agent,
            name: nameOf(chat.agent),
            preview: previewOf(chat.messages),
            time: timeAgo(chat.lastActivity),
            status: 'Active',
            unread: false,
            onOpen: () => openChat('messages'),
          },
        ]
      : []),
    ...sortedPast.map((item) => ({
      id: item.id,
      agent: item.agent,
      name: nameOf(item.agent),
      preview: previewOf(item.messages),
      time: timeAgo(item.updatedAt),
      status: item.resolved ? 'Resolved' : null,
      unread: !readThreads.has(item.id),
      onOpen: () => openThread(item.id),
    })),
  ];

  const latestPast = sortedPast[0];
  const recent = chat.hasStarted
    ? {
        agent: chat.agent,
        snippet: previewOf(chat.messages),
        time: timeAgo(chat.lastActivity),
        unread: false,
        onOpen: () => openChat('home'),
      }
    : latestPast && {
        agent: latestPast.agent,
        snippet: previewOf(latestPast.messages),
        time: timeAgo(latestPast.updatedAt),
        unread: !readThreads.has(latestPast.id),
        onOpen: () => openThread(latestPast.id),
      };

  const showTabs = TAB_VIEWS.includes(view);
  const panelSize = expanded
    ? 'sm:h-[min(780px,calc(100dvh-6rem))] sm:w-[min(680px,calc(100vw-2rem))]'
    : 'sm:w-[400px]';

  let content;
  if (view === 'chat') {
    content = (
      <ChatView
        chat={chat}
        title={title}
        expanded={expanded}
        onBack={() => setView(chatOrigin)}
        onToggleExpand={() => setExpanded((value) => !value)}
        onClose={closeWidget}
        calendlyUrl={calendlyUrl}
      />
    );
  } else if (view === 'thread' && thread) {
    content = (
      <ThreadView
        thread={thread}
        title={title}
        onBack={() => setView('messages')}
        onClose={closeWidget}
        onNew={() => startNewChat('messages')}
      />
    );
  } else if (view === 'messages') {
    content = <MessagesView threads={messageThreads} onNew={() => startNewChat('messages')} />;
  } else {
    content = (
      <HomeView
        title={title}
        home={HOME}
        ready={chat.ready}
        recent={recent}
        onAsk={() => openChat('home')}
        onTopic={chooseTopic}
        onClose={closeWidget}
      />
    );
  }

  return (
    <div className={cn('fixed right-4 bottom-4 z-100 font-sans', className)}>
      <AnimatePresence>
        {open && (
          <motion.section
            key="panel"
            aria-label="Customer support chat"
            initial={{ opacity: 0, scale: 0.92, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 8 }}
            transition={{ type: 'spring', stiffness: 380, damping: 30 }}
            style={{ transformOrigin: 'bottom right' }}
            className={cn(
              'mb-3 flex h-[min(680px,calc(100dvh-6rem))] w-[calc(100vw-2rem)] origin-bottom-right flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-[0_12px_40px_rgba(0,0,0,0.16)] transition-[width,height] duration-300',
              'max-sm:fixed max-sm:inset-0 max-sm:mb-0 max-sm:h-full max-sm:max-h-full max-sm:w-full max-sm:rounded-none max-sm:border-0',
              panelSize,
            )}
          >
            <motion.div
              key={view}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.18 }}
              className="min-h-0 flex-1"
            >
              {content}
            </motion.div>
            {showTabs && <TabBar view={view} onChange={changeTab} unread={unread} />}
          </motion.section>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-label={open ? 'Close support chat' : 'Open support chat'}
        aria-expanded={open}
        className={cn(
          'relative ml-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#c92d6a] text-white shadow-[0_6px_20px_rgba(201,45,106,0.4)] transition-transform duration-200 outline-none focus-visible:ring-2 focus-visible:ring-[#c92d6a]/60 focus-visible:ring-offset-2 active:scale-95',
          open && 'max-sm:hidden',
        )}
      >
        <LauncherIcon open={open} />
        {!open && unread && (
          <span className="absolute -top-1 -right-1 grid h-5 min-w-5 place-items-center rounded-full bg-[#14141a] px-1 text-[11px] font-semibold text-white ring-2 ring-white">
            1
          </span>
        )}
      </button>
    </div>
  );
}
