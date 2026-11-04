"use client";

import { useState } from "react";
import Stars from "@/components/stars";
import { QuoteIcon } from "@/components/icons";
import { initials, TESTIMONIALS } from "@/lib/data";

export default function TestimonialsClient() {
  const [sel, setSel] = useState(0);
  const f = TESTIMONIALS[sel];

  return (
    <>
      <div className="feat glass" id="feat" data-r>
        <QuoteIcon className="bigq" />
        <div className="f-body">
          <span className="tagc">{f.tag}</span>
          <blockquote className="f-text">{f.text}</blockquote>
          <Stars label="5 out of 5 stars" />
          <div className="who">
            <span className="av" style={{ ["--hr" as string]: `${f.hr}deg` }} aria-hidden>
              {initials(f.name)}
            </span>
            <div>
              <b>{f.name}</b>
              <span>{f.role}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-5 mt-10">
        {TESTIMONIALS.map((t, n) => (
          <article
            key={t.name}
            className={"card tcard" + (n === sel ? " on" : "")}
            data-r
            tabIndex={0}
            role="button"
            aria-pressed={n === sel}
            aria-label={`Show review by ${t.name}`}
            onClick={() => setSel(n)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setSel(n);
              }
            }}
          >
            <span className="tagc">{t.tag}</span>
            <Stars />
            <p className="t-text">{t.text}</p>
            <div className="who">
              <span className="av" style={{ ["--hr" as string]: `${t.hr}deg` }} aria-hidden>
                {initials(t.name)}
              </span>
              <div>
                <b>{t.name}</b>
                <span>{t.role}</span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
