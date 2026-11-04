"use client";

import { useEffect, useState } from "react";
import Art from "@/components/art";
import { ZoomIcon } from "@/components/icons";
import { PROJECTS } from "@/lib/data";

export default function WorkViewer() {
  const [sel, setSel] = useState<number | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSel(null);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    document.body.style.overflow = sel !== null ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [sel]);

  return (
    <>
      <div className="grid md:grid-cols-3 gap-5">
        {PROJECTS.map((p, n) => (
          <article
            key={p.title}
            className="card wcard zoomable"
            data-r
            tabIndex={0}
            role="button"
            aria-label={`Open ${p.title}`}
            onClick={() => setSel(n)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setSel(n);
              }
            }}
          >
            <div className="artwrap">
              <Art kind={p.art} hue={p.hue} />
              <span className="zoom">
                <ZoomIcon />
              </span>
            </div>
            <div className="wtxt">
              <h3>{p.title}</h3>
              <p>{p.text}</p>
            </div>
          </article>
        ))}
      </div>

      {sel !== null && (
        <div
          className="viewer"
          role="dialog"
          aria-modal="true"
          aria-label="Project viewer"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSel(null);
          }}
        >
          <div className="vbox">
            <button className="vclose" type="button" aria-label="Close viewer" onClick={() => setSel(null)}>
              &times;
            </button>
            <div className="vimg">
              <Art kind={PROJECTS[sel].art} hue={PROJECTS[sel].hue} />
            </div>
            <div className="vtxt">
              <h3>{PROJECTS[sel].title}</h3>
              <p>{PROJECTS[sel].text}</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
