"use client";

import { useEffect, useState } from "react";

/** Rotating highlight word in the hero "role" line. */
export default function Rotator({ words }: { words: string[] }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((n) => (n + 1) % words.length), 2400);
    return () => clearInterval(t);
  }, [words.length]);
  return (
    <span className="rot" aria-live="off">
      <span className="rot-in" style={{ transform: `translateY(${(-i * 100) / words.length}%)` }}>
        {words.map((w) => (
          <span key={w}>{w}</span>
        ))}
      </span>
    </span>
  );
}
