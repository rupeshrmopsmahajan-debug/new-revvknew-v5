'use client';
import Snowfall from 'react-snowfall';

export function ChristmasSnow() {
  return (
    <Snowfall
      snowflakeCount={150}
      style={{
        position: 'fixed',
        width: '100vw',
        height: '100vh',
        zIndex: 50,
        pointerEvents: 'none',
      }}
    />
  );
}
