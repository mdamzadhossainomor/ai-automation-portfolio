import type { Metadata } from "next";
import WorkViewer from "@/components/work-viewer";
import Cta from "@/components/cta";

export const metadata: Metadata = {
  title: "My Work",
  description:
    "A look at some of the automation and AI systems I have built. Select any project to see it larger.",
};

export default function MyWorkPage() {
  return (
    <>
      <section className="phead">
        <div className="wrap">
          <nav className="crumbs" aria-label="Breadcrumb">
            <a href="/">Home</a>
            <span>/</span>
            <b>My Work</b>
          </nav>
          <span className="eyebrow">My Work</span>
          <h1 className="ph1">
            <span>Selected Projects</span>
            <em className="gt">Built With Care</em>
          </h1>
          <p className="mut">
            A look at some of the automation and AI systems I have built. Select any project to see
            it larger.
          </p>
        </div>
      </section>

      <section className="sec tight">
        <div className="wrap">
          <WorkViewer />
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <Cta
            title="Have a Project"
            em="in Mind?"
            text="Tell me what you would like to automate and we can talk through the best approach."
            primary="Get in Touch"
          />
        </div>
      </section>
    </>
  );
}
