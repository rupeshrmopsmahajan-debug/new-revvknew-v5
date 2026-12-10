export function timeAgo(timestamp, now = Date.now()) {
  const seconds = Math.max(0, Math.floor((now - timestamp) / 1000));
  if (seconds < 45) return 'Just now';
  const minutes = Math.round(seconds / 60);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.round(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.round(hours / 24);
  if (days < 7) return `${days}d ago`;
  return new Date(timestamp).toLocaleDateString('en', { month: 'short', day: 'numeric' });
}

export const formatDate = (iso) =>
  new Date(iso).toLocaleDateString('en', { month: 'short', day: 'numeric', year: 'numeric' });

/** Short one-line preview of the latest message in a thread. */
export function previewOf(messages) {
  const last = [...messages].reverse().find((message) => message.kind !== 'csat' && message.text);
  if (!last) return 'Start a conversation';
  const text = last.text.replace(/\s+/g, ' ').trim();
  return last.role === 'user' ? `You: ${text}` : text;
}
