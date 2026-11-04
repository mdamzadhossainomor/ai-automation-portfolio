import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Cta from "@/components/cta";
import { PROFILE } from "@/lib/data";

export const metadata: Metadata = {
  title: "About Me",
  description:
    "A little about how I think, how I work and why I enjoy making business tasks simpler.",
};

export default function AboutPage() {
  return (
    <>
      <section className="phead">
        <div className="wrap">
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <b>About Me</b>
          </nav>
          <span className="eyebrow">About Me</span>
          <h1 className="ph1">
            <span>The Person Behind</span>
            <em className="gt">the Automation</em>
          </h1>
          <p className="mut">
            A little about how I think, how I work and why I enjoy making business tasks simpler.
          </p>
        </div>
      </section>

      <section className="sec tight">
        <div className="wrap story">
          <div className="story-img" data-r>
            <div className="frame tilt">
              <div className="glow" />
              <div className="photo">
                <Image
                  src={PROFILE.hero}
                  alt="Sadia Tusnia Tinny"
                  fill
                  sizes="(min-width: 900px) 30vw, 82vw"
                  className="pimg"
                />
                <span className="ptint" aria-hidden />
                <span className="pstamp" aria-hidden>
                  ST
                </span>
              </div>
            </div>
          </div>
          <div className="story-txt">
            <span className="eyebrow" data-r>
              My Story
            </span>
            <p className="opening" data-r>
              I build automation so people can spend their time on the work that only people can do.
            </p>
            <p className="mut" data-r>
              I got interested in AI automation because I kept noticing how much of a working day
              disappears into small, repeated tasks: copying details between tools, answering the
              same questions, chasing follow-ups. None of it is difficult, but all of it adds up.
            </p>
            <p className="mut" data-r>
              My approach is to start by listening. Before I build anything, I want to understand how
              your business runs today, where time is lost and what you would like to be different.
              The best automation fits the way your team already works rather than asking everyone to
              change.
            </p>
            <p className="mut" data-r>
              I keep my solutions as simple as they can be while still doing the job well. I explain
              what I am building in plain language, test it carefully, and make sure you know how to
              use it once it is live.
            </p>
            <p className="mut" data-r>
              I am happy to stay involved after launch, because businesses change and automation
              should change with them. If you have a task that slows you down, I would be glad to
              hear about it.
            </p>
            <div className="sig" data-r>
              <b>Sadia Tusnia Tinny</b>
              <span>AI Automation Expert</span>
            </div>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <Cta
            title="Let's Work"
            em="Together"
            text="Tell me about your business and where your time goes. We can start from there."
            primary="Get in Touch"
          />
        </div>
      </section>
    </>
  );
}
