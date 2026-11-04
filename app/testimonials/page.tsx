import type { Metadata } from "next";
import Link from "next/link";
import Cta from "@/components/cta";
import TestimonialsClient from "@/components/testimonials-client";

export const metadata: Metadata = {
  title: "Testimonials",
  description:
    "What it is like to work together, in the words of the people I have built automation for.",
};

export default function TestimonialsPage() {
  return (
    <>
      <section className="phead">
        <div className="wrap">
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <b>Testimonials</b>
          </nav>
          <span className="eyebrow">Testimonials</span>
          <h1 className="ph1">
            <span>Kind Words From</span>
            <em className="gt">People I Have Worked With</em>
          </h1>
          <p className="mut">
            What it is like to work together, in the words of the people I have built automation for.
          </p>
        </div>
      </section>

      <section className="sec tight">
        <div className="wrap">
          <TestimonialsClient />
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <Cta
            title="Ready to Start"
            em="Your Project?"
            text="Tell me what you would like to automate and we can talk through the best way forward."
            primary="Get in Touch"
          />
        </div>
      </section>
    </>
  );
}
