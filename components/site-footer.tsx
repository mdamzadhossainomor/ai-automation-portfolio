import Link from "next/link";
import { EMAIL, NAV_LINKS, PHONE_DISPLAY, PHONE_TEL, SERVICES } from "@/lib/data";

export default function SiteFooter() {
  return (
    <footer className="ftr">
      <div className="wrap">
        <div className="fg">
          <div>
            <Link className="brand" href="/">
              <span className="mark">ST</span>
              <span>Sadia Tusnia Tinny</span>
            </Link>
            <p className="mut">
              AI automation that saves time, cuts operating costs and helps businesses scale
              smarter.
            </p>
            <div className="soc">
              <a href="#" aria-label="LinkedIn" target="_blank" rel="noopener">in</a>
              <a href="#" aria-label="GitHub" target="_blank" rel="noopener">gh</a>
              <a href="#" aria-label="X" target="_blank" rel="noopener">X</a>
            </div>
          </div>
          <div>
            <h4>Quick Links</h4>
            {NAV_LINKS.map((l) => (
              <Link key={l.href} href={l.href}>
                {l.label}
              </Link>
            ))}
          </div>
          <div>
            <h4>Services</h4>
            {SERVICES.map((s) => (
              <Link key={s.title} href="/services">
                {s.title}
              </Link>
            ))}
          </div>
          <div>
            <h4>Get in Touch</h4>
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            <a href={`tel:${PHONE_TEL}`}>{PHONE_DISPLAY}</a>
            <Link className="btn ghost sm" href="/admin/">
              Admin Panel
            </Link>
          </div>
        </div>
        <div className="copy">&copy; 2026 Sadia Tusnia Tinny. All rights reserved.</div>
      </div>
    </footer>
  );
}
