'use client';

import { useEffect, useState } from 'react';

function limaTime() {
  return new Intl.DateTimeFormat('es-PE', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
    timeZone: 'America/Lima',
  }).format(new Date());
}

/** Chip "en vivo" con la hora de Lima: transmite que hay un equipo operando. */
export default function LiveStatus({ className = '' }: { className?: string }) {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    setTime(limaTime());
    const id = window.setInterval(() => setTime(limaTime()), 15000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div
      className={`inline-flex items-center gap-3 rounded-xl border border-white/10 bg-[#0b1426]/75 px-4 py-2.5 shadow-lg backdrop-blur-md ${className}`}
    >
      <span className="relative flex h-2 w-2">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
      </span>
      <span className="font-mono text-[15px] font-bold tabular-nums tracking-wide text-white">
        {time ?? '--:--'}
      </span>
      <span className="text-[13px] font-medium text-[#c9d6ec]">Lima · Equipo en línea</span>
    </div>
  );
}
