'use client';

import { cn } from '../../lib/cn';

export function IconButton({ label, variant = 'default', className, ...props }) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      className={cn(
        'grid h-9 w-9 shrink-0 place-items-center rounded-full transition-colors outline-none active:scale-95',
        'focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-40',
        variant === 'onDark'
          ? 'text-white/85 hover:bg-white/15 hover:text-white focus-visible:ring-white/60 focus-visible:ring-offset-[#c92d6a]'
          : 'text-[#62626e] hover:bg-[#f4f4f6] hover:text-[#14141a] focus-visible:ring-[#c92d6a]/50 focus-visible:ring-offset-white',
        className,
      )}
      {...props}
    />
  );
}
