import type { Metadata } from "next";
import Link from "next/link";
import Cta from "@/components/cta";
import { CheckIcon, Icon } from "@/components/icons";
import { SERVICES } from "@/lib/data";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Every project begins with understanding how your business runs today. I then design, build and test the automation, and stay available after launch so everything keeps working as you grow.",
};

export default function ServicesPage() {
  return (
    <>
      <section className="phead">
        <div className="wrap">
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <b>Services</b>
          </nav>
          <span className="eyebrow">Services</span>
          <h1 className="ph1">
            <span>How I Can Help</span>
            <em className="gt">Your Business Grow</em>
          </h1>
          <p className="mut">
            Every project begins with understanding how your business runs today. I then design,
            build and test the automation, and stay available after launch so everything keeps
            working as you grow.
          </p>
        </div>
      </section>

      <section className="sec tight">
        <div className="wrap">
          <div className="grid md:grid-cols-3 gap-5 items-start">
            {SERVICES.map((s, n) => (
              <article className="card snum" data-r key={s.title}>
                <span className="cnum" aria-hidden>
                  {String(n + 1).padStart(2, "0")}
                </span>
                <div className="ctop">
                  <span className="ico">
                    <Icon name={s.icon} />
                  </span>
                  <span className="tagc">{s.tag}</span>
                </div>
                <h3 className="mt-4 font-semibold">{s.title}</h3>
                <p className="mt-1.5">{s.detail}</p>
                <h4 className="incl">What&rsquo;s Included</h4>
                <ul>
                  {s.included.map((li) => (
                    <li key={li}>
                      <CheckIcon />
                      {li}
                    </li>
                  ))}
                </ul>
                <div className="cfoot">
                  <small>Pricing on request</small>
                  <Link className="btn sm" href="/contact">
                    Get Started
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <Cta
            title="Not Sure Which Service"
            em="Fits You Best?"
            text="Describe what slows your team down and we will work out the right solution together."
            primary="Get Started"
          />
        </div>
      </section>
    </>
  );
}
