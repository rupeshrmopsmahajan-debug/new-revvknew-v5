import {
  IconCalculator,
  IconCalendarTime,
  IconCoin,
  IconHeartbeat,
  IconMathFunction,
  IconArrowsExchange,
} from '@tabler/icons-react';

const ICONS = {
  finance: IconCoin,
  health: IconHeartbeat,
  math: IconMathFunction,
  conversion: IconArrowsExchange,
  'date-time': IconCalendarTime,
};

export const iconOf = (slug) => ICONS[slug] ?? IconCalculator;

export const categoryLabel = (slug) =>
  slug === 'date-time'
    ? 'Date & Time'
    : slug.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
