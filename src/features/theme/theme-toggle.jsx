// 'use client';

// import { IconDeviceDesktop, IconMoon, IconSun } from '@tabler/icons-react';
// import { useTheme } from 'next-themes';
// import { useSyncExternalStore } from 'react';

// const modes = [
//   { value: 'light', label: 'Light', icon: IconSun },
//   { value: 'dark', label: 'Dark', icon: IconMoon },
//   { value: 'system', label: 'System', icon: IconDeviceDesktop },
// ];

// const subscribe = () => () => {};
// const useMounted = () =>
//   useSyncExternalStore(
//     subscribe,
//     () => true,
//     () => false,
//   );

// export function ThemeToggle() {
//   const { theme, setTheme } = useTheme();
//   const mounted = useMounted();

//   const activeValue = mounted ? (theme ?? 'system') : 'system';

//   const currentIndex = Math.max(
//     0,
//     modes.findIndex((m) => m.value === activeValue),
//   );
//   const current = modes[currentIndex];
//   const next = modes[(currentIndex + 1) % modes.length];

//   const label = mounted ? `Theme: ${current.label}. Switch to ${next.label}` : 'Change theme';

//   return (
//     <button
//       type="button"
//       onClick={() => setTheme(next.value)}
//       aria-label={label}
//       title={mounted ? `Theme: ${current.label}` : 'Change theme'}
//       className="relative inline-flex size-8 cursor-pointer items-center justify-center rounded-lg bg-card transition-colors duration-200 outline-none hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring/50"
//     >
//       {modes.map(({ value, icon: Icon }) => {
//         const active = mounted && activeValue === value;

//         return (
//           <Icon
//             key={value}
//             aria-hidden="true"
//             className={`absolute size-4 transition-all duration-300 ease-out ${
//               active ? 'scale-100 rotate-0 opacity-100' : 'scale-50 -rotate-90 opacity-0'
//             }`}
//           />
//         );
//       })}
//     </button>
//   );
// }
'use client';

import { IconMoon, IconSun } from '@tabler/icons-react';
import { useTheme } from 'next-themes';
import { useSyncExternalStore } from 'react';

const modes = [
  { value: 'light', label: 'Light', icon: IconSun },
  { value: 'dark', label: 'Dark', icon: IconMoon },
];

const subscribe = () => () => {};
const useMounted = () =>
  useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useMounted();

  // Resolve 'system' to 'light' or 'dark' so the toggle always matches the active theme
  const activeValue = mounted && resolvedTheme === 'dark' ? 'dark' : 'light';

  const currentIndex = activeValue === 'dark' ? 1 : 0;
  const current = modes[currentIndex];
  const next = modes[(currentIndex + 1) % modes.length];

  const label = mounted ? `Theme: ${current.label}. Switch to ${next.label}` : 'Change theme';

  return (
    <button
      type="button"
      onClick={() => setTheme(next.value)}
      aria-label={label}
      title={mounted ? `Theme: ${current.label}` : 'Change theme'}
      className="relative inline-flex size-8 cursor-pointer items-center justify-center rounded-lg bg-card transition-colors duration-200 outline-none hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring/50"
    >
      {modes.map(({ value, icon: Icon }) => {
        const active = mounted && activeValue === value;

        return (
          <Icon
            key={value}
            aria-hidden="true"
            className={`absolute size-4 transition-all duration-300 ease-out ${
              active ? 'scale-100 rotate-0 opacity-100' : 'scale-50 -rotate-90 opacity-0'
            }`}
          />
        );
      })}
    </button>
  );
}
