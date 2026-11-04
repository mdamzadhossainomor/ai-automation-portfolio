import Link from "next/link";
import Image from "next/image";
import Cta from "@/components/cta";
import Rotator from "@/components/rotator";
import Stats from "@/components/stats";
import TestSlider from "@/components/test-slider";
import { ArrowIcon, CheckIcon, Icon } from "@/components/icons";
import {
  MARQUEE,
  PROFILE,
  PROJECTS,
  SERVICES,
  TESTIMONIALS,
  TOOLS,
} from "@/lib/data";

const ROLES = ["n8n Automation", "SaaS Project", "Lead Generation", "RAG Agent", "AI Chatbot"];

export default function HomePage() {
  return (
    <>
      {/* ------- Hero ------- */}
      <section className="hero">
        <div className="wrap hero-g">
          <div className="hero-l">
            <div className="pill" data-i style={{ ["--d" as string]: "0.1s" }}>
              <i />
              Available for new projects
            </div>
            <h1>
              <span className="ln">
                <span data-i style={{ ["--d" as string]: "0.2s" }}>
                  Sadia Tusnia
                </span>
              </span>
              <span className="ln">
                <span data-i style={{ ["--d" as string]: "0.32s" }}>
                  Tinny
                </span>
              </span>
            </h1>
            <p className="role" data-i style={{ ["--d" as string]: "0.45s" }}>
              AI Automation Expert
              <span className="sep" />
              <Rotator words={ROLES} />
            </p>
            <p className="tag" data-i style={{ ["--d" as string]: "0.55s" }}>
              &ldquo;Transforming Businesses <em className="gt">Through AI-Powered Automation</em>&rdquo;
            </p>
            <p className="intro" data-i style={{ ["--d" as string]: "0.65s" }}>
              I specialize in building smart AI-powered automation systems that help businesses save
              time, reduce operational costs, and increase productivity. From AI chatbots and
              automated customer support to workflow automation, lead generation, and CRM
              integration, I create solutions that simplify business operations. My goal is to
              eliminate repetitive tasks, improve efficiency, and help businesses scale smarter with
              AI technology.
            </p>
            <div className="btns" data-i style={{ ["--d" as string]: "0.75s" }}>
              <Link className="btn" href="/my-work">
                View My Work
              </Link>
              <Link className="btn ghost" href="/contact">
                Hire Me
              </Link>
            </div>
            <div data-i style={{ ["--d" as string]: "0.85s" }}>
              <div className="soc">
                <a href="#" aria-label="LinkedIn" target="_blank" rel="noopener">in</a>
                <a href="#" aria-label="GitHub" target="_blank" rel="noopener">gh</a>
                <a href="#" aria-label="X" target="_blank" rel="noopener">X</a>
              </div>
            </div>
          </div>

          <div className="hero-r" data-i style={{ ["--d" as string]: "0.4s" }}>
            <div className="frame tilt">
              <div className="glow" />
              <div className="photo">
                <Image
                  src={PROFILE.hero}
                  alt="Portrait of Sadia Tusnia Tinny"
                  fill
                  priority
                  sizes="(min-width: 960px) 40vw, 88vw"
                  className="pimg"
                />
                <span className="ptint" aria-hidden />
                <span className="pstamp" aria-hidden>
                  ST
                </span>
              </div>
              <div className="fcard f0">
                <b>10+</b>
                <span>Automations Built</span>
              </div>
              <div className="fcard f1">
                <b>24/7</b>
                <span>Always-On Systems</span>
              </div>
            </div>
          </div>
        </div>
        <div className="wrap">
          <div className="scroll">
            <i />
            Scroll
          </div>
        </div>
      </section>

      {/* ------- Stats ------- */}
      <section className="sec tight">
        <div className="wrap">
          <Stats />
        </div>
      </section>

      {/* ------- Services preview ------- */}
      <section className="sec">
        <div className="wrap">
          <div className="head" data-r>
            <span className="eyebrow">Services</span>
            <h2>
              What I <em className="gt">Can Automate for You</em>
            </h2>
            <p>Practical AI solutions that remove busywork and keep your business moving.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-5">
            {SERVICES.map((s, n) => (
              <article className="card snum" data-r key={s.title}>
                <span className="cnum" aria-hidden>
                  {String(n + 1).padStart(2, "0")}
                </span>
                <span className="ico">
                  <Icon name={s.icon} />
                </span>
                <h3 className="mt-3.5 font-semibold">{s.title}</h3>
                <p className="mt-1.5">{s.blurb}</p>
                <ul>
                  {s.included.slice(0, 3).map((li) => (
                    <li key={li}>
                      <CheckIcon />
                      {li}
                    </li>
                  ))}
                </ul>
                <Link className="more" href="/services">
                  Learn more <ArrowIcon />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ------- Featured work ------- */}
      <section className="sec">
        <div className="wrap">
          <div className="head" data-r>
            <span className="eyebrow">Featured Work</span>
            <h2>
              Recent <em className="gt">Projects</em>
            </h2>
          </div>
          <div className="grid md:grid-cols-2 gap-5">
            {PROJECTS.slice(0, 4).map((p) => (
              <Link className="proj progressive" href="/my-work" data-r key={p.title}>
                <div className="ph imgbox">
                  <Image src={p.image} alt="" fill sizes="(min-width: 768px) 46vw, 90vw" className="pimg pz" />
                  <span className="proj-tag">{p.tag}</span>
                </div>
                <div className="ov">
                  <h3>{p.title}</h3>
                  <p>{p.text}</p>
                </div>
              </Link>
            ))}
          </div>
          <div className="center" data-r>
            <Link className="btn" href="/my-work">
              View Full Portfolio
            </Link>
          </div>
        </div>
      </section>

      {/* ------- About strip ------- */}
      <section className="sec">
        <div className="wrap about">
          <div className="ab-img" data-r>
            <div className="photo ab-photo">
              <Image
                src={PROFILE.about}
                alt="Sadia Tusnia Tinny"
                fill
                sizes="(min-width: 900px) 38vw, 86vw"
                className="pimg"
              />
              <span className="ptint" aria-hidden />
            </div>
            <div className="badge">
              <b>3+</b>
              <span>Years Experience</span>
            </div>
          </div>
          <div data-r>
            <span className="eyebrow">About Me</span>
            <h2 className="h2x">
              Smart Automation, <em className="gt">Built Around Your Business</em>
            </h2>
            <p className="mut mt-4 text-[0.95rem] leading-relaxed">
              I help businesses replace repetitive manual work with reliable AI-powered systems that
              run quietly in the background.
            </p>
            <p className="mut mt-3 text-[0.95rem] leading-relaxed">
              Every project starts with understanding how your team works, so the automation fits
              your process instead of forcing you to change it.
            </p>
            <ul className="ticks">
              {[
                "Practical, results-focused solutions",
                "Clear communication at every step",
                "Systems built to scale with you",
                "Ongoing support after launch",
              ].map((t) => (
                <li key={t}>
                  <CheckIcon />
                  {t}
                </li>
              ))}
            </ul>
            <Link className="btn" href="/about">
              Learn More About Me
            </Link>
          </div>
        </div>
      </section>

      {/* ------- Tools + marquee ------- */}
      <section className="sec">
        <div className="wrap">
          <div className="head" data-r>
            <h2>Tools &amp; Expertise</h2>
          </div>
          <div className="chips" data-r>
            {TOOLS.map((t) => (
              <span key={t}>{t}</span>
            ))}
          </div>
        </div>
        <div className="marq" aria-hidden>
          <div className="mt">
            {[...MARQUEE, ...MARQUEE, ...MARQUEE].map((m, n) => (
              <span key={n}>{m}</span>
            ))}
          </div>
        </div>
      </section>

      {/* ------- Testimonial slider ------- */}
      <section className="sec">
        <div className="wrap">
          <div className="head" data-r>
            <span className="eyebrow">Testimonials</span>
            <h2>
              Kind Words <em className="gt">From Clients</em>
            </h2>
          </div>
          <TestSlider
            slides={TESTIMONIALS.slice(0, 3).map((t) => ({ text: t.text, name: t.name, role: t.role }))}
          />
          <div className="center" data-r>
            <Link className="btn ghost" href="/testimonials">
              Read All Testimonials
            </Link>
          </div>
        </div>
      </section>

      {/* ------- CTA ------- */}
      <section className="sec">
        <div className="wrap">
          <Cta
            title="Ready to Automate Your Business?"
            em=""
            text="Tell me what slows you down and let's build a system that takes it off your plate."
            primary="Hire Me"
          />
        </div>
      </section>
    </>
  );
}
