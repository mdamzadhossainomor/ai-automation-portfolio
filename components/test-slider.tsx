"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowIcon } from "@/components/icons";

type Slide = { text: string; name: string; role: string };

export default function TestSlider({ slides }: { slides: Slide[] }) {
  const [i, setI] = useState(0);
  const go = (n: number) => setI((s) => (s + n + slides.length) % slides.length);

  useEffect(() => {
    const t = setInterval(() => go(1), 6500);
    return () => clearInterval(t);
  }, [i]);

  return (
    <div className="slider glass" data-r>
      <div className="s-view">
        <div
          className="s-track"
          style={{ transform: `translateX(${-i * 100}%)` }}
          aria-live="polite"
        >
          {slides.map((s, n) => (
            <figure className="slide" key={n} aria-hidden={n !== i}>
              <blockquote>&ldquo;{s.text}&rdquo;</blockquote>
              <figcaption>
                <b>{s.name}</b> <span className="mut2">— {s.role}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
      <div className="s-ctl">
        <button className="sb" onClick={() => go(-1)} aria-label="Previous">
          <ArrowIcon className="ic flip" />
        </button>
        <div className="dots">
          {slides.map((_, n) => (
            <button
              key={n}
              className={"dot" + (n === i ? " on" : "")}
              aria-label={`Review ${n + 1}`}
              onClick={() => setI(n)}
            />
          ))}
        </div>
        <button className="sb" onClick={() => go(1)} aria-label="Next">
          <ArrowIcon className="ic" />
        </button>
      </div>
    </div>
  );
}
