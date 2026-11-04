"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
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
            className="card wcard wzoom"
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
            <div className="imgbox">
              <Image src={p.image} alt="" fill sizes="(min-width: 768px) 30vw, 88vw" className="pimg" />
              <span className="proj-tag">{p.tag}</span>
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
              <Image src={PROJECTS[sel].image} alt="" fill sizes="720px" className="pimg" />
              <span className="proj-tag">{PROJECTS[sel].tag}</span>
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
