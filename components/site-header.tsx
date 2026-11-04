"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { NAV_LINKS } from "@/lib/data";

export default function SiteHeader() {
  const pathname = usePathname();
  const [sc, setSc] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const on = () => setSc(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className={"hdr" + (sc ? " sc" : "")}>
      <div className="wrap hdr-in">
        <Link className="brand" href="/">
          <span className="mark">ST</span>
          <span>Sadia Tusnia Tinny</span>
        </Link>
        <nav className="nav" aria-label="Main">
          {NAV_LINKS.map((l) => (
            <Link key={l.href} href={l.href} className={pathname === l.href ? "cur" : undefined} aria-current={pathname === l.href ? "page" : undefined}>
              {l.label}
            </Link>
          ))}
        </nav>
        <Link className="btn sm hire" href="/contact">
          Hire Me
        </Link>
        <button
          className={"burger" + (open ? " on" : "")}
          aria-label="Menu"
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          <i />
          <i />
        </button>
      </div>
      {open && (
        <div className="mnav">
          {NAV_LINKS.map((l) => (
            <Link key={l.href} href={l.href} className={pathname === l.href ? "cur" : undefined}>
              {l.label}
            </Link>
          ))}
          <Link className="btn sm" href="/contact" style={{ marginTop: "0.6rem" }}>
            Hire Me
          </Link>
        </div>
      )}
    </header>
  );
}
