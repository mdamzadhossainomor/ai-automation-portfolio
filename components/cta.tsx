import Link from "next/link";
import { EMAIL } from "@/lib/data";

/** Shared closing "Let's work together" glass banner. */
export default function Cta({
  title,
  em,
  text,
  primary,
  href = "/contact",
  mailto = false,
}: {
  title: string;
  em: string;
  text: string;
  primary: string;
  href?: string;
  mailto?: boolean;
}) {
  return (
    <div className="cta glass" data-r>
      <h2>
        {title} {em ? <em className="gt">{em}</em> : null}
      </h2>
      <p>{text}</p>
      <div className="btns c">
        {mailto ? (
          <a className="btn" href={`mailto:${EMAIL}`}>
            {primary}
          </a>
        ) : (
          <Link className="btn" href={href}>
            {primary}
          </Link>
        )}
        <a className="btn ghost" href={`mailto:${EMAIL}`}>
          {EMAIL}
        </a>
      </div>
    </div>
  );
}
