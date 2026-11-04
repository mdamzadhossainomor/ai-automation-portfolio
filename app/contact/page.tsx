import type { Metadata } from "next";
import Link from "next/link";
import ContactForm from "@/components/contact-form";
import { ArrowIcon, ChatIcon, MailIcon, PhoneIcon } from "@/components/icons";
import { EMAIL, PHONE_DISPLAY, PHONE_TEL, WHATSAPP } from "@/lib/data";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Tell me what slows your business down and I will suggest a practical way to automate it. Send a message below or use any of the contact options.",
};

export default function ContactPage() {
  return (
    <>
      <section className="phead">
        <div className="wrap">
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <b>Contact</b>
          </nav>
          <span className="eyebrow">Contact</span>
          <h1 className="ph1">
            <span>Let&rsquo;s Talk About</span>
            <em className="gt">Your Next Project</em>
          </h1>
          <p className="mut">
            Tell me what slows your business down and I will suggest a practical way to automate it.
            Send a message below or use any of the contact options.
          </p>
        </div>
      </section>

      <section className="sec tight">
        <div className="wrap cgrid">
          <div className="cpanel glass" data-r>
            <ContactForm />
          </div>

          <aside className="cside">
            <a className="card ccard" data-r href={`mailto:${EMAIL}`}>
              <span className="ico">
                <MailIcon />
              </span>
              <span className="cc-t">
                <small>Email</small>
                <b>{EMAIL}</b>
                <em>Best for project details</em>
              </span>
              <ArrowIcon className="go" />
            </a>
            <a className="card ccard" data-r href={`tel:${PHONE_TEL}`}>
              <span className="ico">
                <PhoneIcon />
              </span>
              <span className="cc-t">
                <small>Phone</small>
                <b>{PHONE_DISPLAY}</b>
                <em>Call me directly</em>
              </span>
              <ArrowIcon className="go" />
            </a>
            <a className="card ccard" data-r href={WHATSAPP} target="_blank" rel="noopener">
              <span className="ico">
                <ChatIcon />
              </span>
              <span className="cc-t">
                <small>WhatsApp</small>
                <b>{PHONE_DISPLAY}</b>
                <em>Send me a quick message</em>
              </span>
              <ArrowIcon className="go" />
            </a>

            <div className="online glass" data-r>
              <h3>Find Me Online</h3>
              <div className="soc">
                <a href="#" aria-label="LinkedIn" target="_blank" rel="noopener">
                  in
                </a>
                <a href="#" aria-label="GitHub" target="_blank" rel="noopener">
                  gh
                </a>
                <a href="#" aria-label="X" target="_blank" rel="noopener">
                  X
                </a>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
