'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { FLOWS, START, TALK_TO_PERSON } from './chat-flow';
import { answerQuestion, isHumanRequest } from './mockData';

let messageSequence = 0;
const createId = () => `chat-${++messageSequence}`;

function makeUserMessage(text, attachments = []) {
  return { id: createId(), role: 'user', text, attachments };
}

function makeAssistantMessage(node, key, textOverride, extra = {}) {
  return {
    id: createId(),
    role: 'assistant',
    agent: 'fin',
    key,
    text: textOverride ?? [node?.text1, node?.text2].filter(Boolean).join('\n\n'),
    answers: node?.answers ?? [],
    links: node?.links ?? [],
    type: node?.type,
    isFinal: Boolean(node?.isFinal),
    sources: [],
    ...extra,
  };
}

function getNextKey(next, answer) {
  if (typeof next === 'function') return next(answer);
  if (typeof next === 'string') return next;
  if (next && typeof next === 'object') return next[answer];
  return undefined;
}

const isValidEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

export function useChat() {
  const [currentKey, setCurrentKey] = useState(START);
  const [messages, setMessages] = useState(() => [makeAssistantMessage(FLOWS[START], START)]);
  const [lead, setLead] = useState({});
  const [typing, setTyping] = useState(false);
  const [streaming, setStreaming] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const [agent, setAgent] = useState('fin');
  const [lastActivity, setLastActivity] = useState(0);
  const timerRef = useRef(null);
  const streamRef = useRef(null);
  const agentRef = useRef('fin');

  const node = useMemo(() => FLOWS[currentKey] ?? null, [currentKey]);
  const ready = true;
  const isCalendly = node?.type === 'calendly';

  useEffect(() => {
    if (hasStarted) setLastActivity(Date.now());
  }, [messages, hasStarted]);

  const clearPendingReply = useCallback(() => {
    if (timerRef.current) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    if (streamRef.current) {
      window.clearInterval(streamRef.current);
      streamRef.current = null;
    }
  }, []);

  useEffect(() => clearPendingReply, [clearPendingReply]);

  const goTo = useCallback(
    (nextKey) => {
      if (!FLOWS[nextKey]) return false;
      clearPendingReply();
      setTyping(true);
      timerRef.current = window.setTimeout(() => {
        setCurrentKey(nextKey);
        setMessages((current) => [
          ...current,
          makeAssistantMessage(FLOWS[nextKey], nextKey, undefined, { agent: agentRef.current }),
        ]);
        setTyping(false);
        timerRef.current = null;
      }, 320);
      return true;
    },
    [clearPendingReply],
  );

  /** Adds an assistant message and reveals its text word by word. */
  const streamAssistant = useCallback((message) => {
    const tokens = message.text.split(/(\s+)/);
    setMessages((current) => [...current, { ...message, text: '', streaming: true }]);
    setStreaming(true);
    let shown = 0;
    streamRef.current = window.setInterval(() => {
      shown += 4;
      const done = shown >= tokens.length;
      setMessages((current) =>
        current.map((item) =>
          item.id === message.id
            ? { ...item, text: tokens.slice(0, shown).join(''), streaming: !done }
            : item,
        ),
      );
      if (done) {
        window.clearInterval(streamRef.current);
        streamRef.current = null;
        setStreaming(false);
      }
    }, 35);
  }, []);

  const replyWithAnswer = useCallback(
    (result, sourceNode, sourceKey) => {
      clearPendingReply();
      setTyping(true);
      timerRef.current = window.setTimeout(() => {
        timerRef.current = null;
        setTyping(false);
        streamAssistant(
          makeAssistantMessage(sourceNode, sourceKey, result.text, {
            agent: agentRef.current,
            sources: result.sources,
            feedback: result.kind === 'answer',
            canEscalate: result.kind === 'answer' || result.kind === 'fallback',
          }),
        );
      }, 650);
    },
    [clearPendingReply, streamAssistant],
  );

  /** Hands the conversation to a human, then continues with the name/email flow. */
  const handoff = useCallback(() => {
    clearPendingReply();
    setTyping(true);
    timerRef.current = window.setTimeout(() => {
      timerRef.current = null;
      agentRef.current = 'sarah';
      setAgent('sarah');
      setLead((current) => ({ ...current, handoff: true }));
      setMessages((current) => [
        ...current,
        makeAssistantMessage(
          null,
          'handoff',
          "Hi, I'm Sarah from the RevKnew team 👋 I've read your conversation so far, so there's no need to repeat yourself.",
          { agent: 'sarah' },
        ),
      ]);
      goTo('handoff_name');
    }, 600);
    return true;
  }, [clearPendingReply, goTo]);

  const applyChoice = useCallback(
    (sourceNode, answer) => {
      if (!sourceNode || !answer) return false;

      if (answer === TALK_TO_PERSON) {
        setMessages((current) => [...current, makeUserMessage(answer)]);
        setHasStarted(true);
        return handoff();
      }

      const nextKey = getNextKey(sourceNode.next, answer);
      if (!nextKey || !FLOWS[nextKey]) return false;

      setMessages((current) => [...current, makeUserMessage(answer)]);
      setHasStarted(true);
      if (sourceNode.field && !answer.startsWith('←')) {
        setLead((current) => ({ ...current, [sourceNode.field]: answer }));
      }
      return goTo(nextKey);
    },
    [goTo, handoff],
  );

  const choose = useCallback(
    (answer) => {
      if (typing || streaming || !node) return false;
      return applyChoice(node, answer);
    },
    [applyChoice, node, streaming, typing],
  );

  const send = useCallback(
    (rawValue, attachments = []) => {
      const value = rawValue?.trim() ?? '';
      if ((!value && !attachments.length) || typing || streaming || !node) return false;

      if (node.input) {
        if (!value) return false;
        if (node.input === 'email' && !isValidEmail(value)) return false;
        setMessages((current) => [...current, makeUserMessage(value, attachments)]);
        setHasStarted(true);
        if (node.field) setLead((current) => ({ ...current, [node.field]: value }));
        const nextKey = getNextKey(node.next, value);
        if (nextKey && FLOWS[nextKey]) return goTo(nextKey);
        return true;
      }

      // Free text on a choice step: answer from the help center, or hand off to a person.
      setMessages((current) => [...current, makeUserMessage(value, attachments)]);
      setHasStarted(true);

      if (isHumanRequest(value)) return handoff();

      const result = value
        ? answerQuestion(value)
        : {
            kind: 'attachment',
            sources: [],
            text: 'Thanks, I can see your attachment. Tell me a little more about what you need, or I can bring in a person from our team.',
          };
      replyWithAnswer(
        result.kind === 'attachment' ? { ...result, kind: 'fallback' } : result,
        node,
        currentKey,
      );
      return true;
    },
    [currentKey, goTo, handoff, node, replyWithAnswer, streaming, typing],
  );

  /** 👍 / 👎 on an AI answer. A 👍 offers the CSAT card; a 👎 offers a person. */
  const rateAnswer = useCallback(
    (messageId, value) => {
      setMessages((current) =>
        current.map((item) => (item.id === messageId ? { ...item, helpful: value } : item)),
      );
      clearPendingReply();
      timerRef.current = window.setTimeout(() => {
        timerRef.current = null;
        const extra =
          value === 'up'
            ? {
                kind: 'csat',
                rating: null,
                answers: node?.answers ?? [],
              }
            : { answers: [TALK_TO_PERSON, ...(node?.answers ?? [])] };
        const text =
          value === 'up'
            ? 'Glad that helped! This conversation is marked as resolved. How was your experience?'
            : 'Sorry about that. Would you like me to bring in a person from our team?';
        setMessages((current) => [
          ...current,
          makeAssistantMessage(node, currentKey, text, { agent: agentRef.current, ...extra }),
        ]);
      }, 450);
    },
    [clearPendingReply, currentKey, node],
  );

  const submitRating = useCallback(
    (messageId, rating) => {
      setMessages((current) =>
        current.map((item) => (item.id === messageId ? { ...item, rating } : item)),
      );
      clearPendingReply();
      timerRef.current = window.setTimeout(() => {
        timerRef.current = null;
        setMessages((current) => [
          ...current,
          makeAssistantMessage(
            node,
            currentKey,
            'Thanks for the feedback 🙏 Anything else I can help with?',
            { agent: agentRef.current },
          ),
        ]);
      }, 400);
    },
    [clearPendingReply, currentKey, node],
  );

  const restart = useCallback(() => {
    clearPendingReply();
    agentRef.current = 'fin';
    setAgent('fin');
    setCurrentKey(START);
    setMessages([makeAssistantMessage(FLOWS[START], START)]);
    setLead({});
    setTyping(false);
    setStreaming(false);
    setHasStarted(false);
  }, [clearPendingReply]);

  /** Starts a fresh conversation and immediately picks a main-menu option. */
  const startWith = useCallback(
    (answer) => {
      restart();
      return applyChoice(FLOWS[START], answer);
    },
    [applyChoice, restart],
  );

  const booked = useCallback(() => {
    if (currentKey === 'slotbooking') {
      setHasStarted(true);
      goTo('booking_confirmed');
    }
  }, [currentKey, goTo]);

  return {
    node,
    currentKey,
    messages,
    lead,
    typing,
    streaming,
    ready,
    isCalendly,
    hasStarted,
    agent,
    lastActivity,
    choose,
    send,
    restart,
    startWith,
    rateAnswer,
    submitRating,
    booked,
  };
}
