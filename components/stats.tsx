"use client";

import { useEffect, useRef, useState } from "react";

const STATS: Array<{ to: number; label: string }> = [
  { to: 10, label: "Projects Delivered" },
  { to: 8, label: "Happy Clients" },
  { to: 3, label: "Years Experience" },
  { to: 15, label: "Tools Mastered" },
];

/** Glass stats strip with count-up numbers when scrolled into view. */
export default function Stats() {
  const ref = useRef<HTMLDivElement>(null);
  const [vals, setVals] = useState<number[]>(() => STATS.map(() => 0));
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting) || started.current) return;
        started.current = true;
        io.disconnect();
        const t0 = performance.now();
        const dur = 1500;
        const tick = (t: number) => {
          const p = Math.min(1, (t - t0) / dur);
          const e = 1 - Math.pow(1 - p, 3);
          setVals(STATS.map((s) => Math.round(s.to * e)));
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      },
      { threshold: 0.3 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div className="glass stats" ref={ref} data-r>
      {STATS.map((s, n) => (
        <div key={s.label}>
          <b>
            <span className="cnt">{vals[n]}</span>+
          </b>
          <small>{s.label}</small>
        </div>
      ))}
    </div>
  );
}
