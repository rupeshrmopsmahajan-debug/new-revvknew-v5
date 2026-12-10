'use client';

import { IconSparkles } from '@tabler/icons-react';
import { cn } from '../../lib/cn';
import { AGENTS } from './mockData';

export function Avatar({ agent = 'fin', size = 32, online = false, ring = false, className }) {
  const person = AGENTS[agent] ?? AGENTS.fin;
  return (
    <span
      className={cn(
        'relative grid shrink-0 place-items-center rounded-full font-semibold',
        person.ai ? 'bg-[#fbe4ee] text-[#c92d6a]' : person.tone,
        ring && 'ring-2 ring-white',
        className,
      )}
      style={{ width: size, height: size, fontSize: Math.round(size * 0.38) }}
    >
      {person.ai ? <IconSparkles size={Math.round(size * 0.5)} /> : person.initials}
      {online && (
        <span className="absolute -right-0.5 -bottom-0.5 h-2.5 w-2.5 rounded-full bg-emerald-500 ring-2 ring-white" />
      )}
    </span>
  );
}
