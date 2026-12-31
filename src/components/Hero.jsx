import { ArrowRight, Download, ArrowUpRight } from "lucide-react";
import { proof } from "../data/proof.js";
import { profile } from "../data/profile.js";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons.jsx";

const iconLink =
  "inline-flex size-[52px] items-center justify-center rounded-xl border border-line text-[#c3c4dc] transition-colors hover:border-violet hover:text-white";

export default function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="mx-auto grid max-w-[1180px] items-center gap-16 px-5 pb-28 pt-16 sm:px-8 md:pt-24 lg:grid-cols-[1fr_400px] lg:items-start"
    >
      <div className="flex flex-col gap-6">
        <p className="inline-flex items-center gap-2.5 font-mono text-[13px] text-muted">
          <span aria-hidden className="size-2 rounded-full bg-ok" />
          {profile.availability} · Winnipeg
        </p>

        <h1
          id="hero-title"
          className="font-display text-[50px] font-bold leading-[1.02] tracking-[-0.03em] text-white sm:text-[72px]"
        >
          Hana <span className="text-violet">Berhe</span>
        </h1>

        <div className="flex flex-col gap-2.5">
          <p className="font-display text-2xl font-medium tracking-[-0.01em] sm:text-[30px]">
            {profile.title}
          </p>
          <span aria-hidden className="h-1 w-[72px] rounded-sm bg-pink" />
        </div>

        <p className="max-w-[560px] text-[19px] text-muted">
          I build and deploy full-stack web apps with React, Node.js and MySQL, including AI
          features like semantic search and RAG. Most recently, on a 4-person team, I built the
          authentication and security layer, the frontend foundation and the AWS deployment of a
          garage management system that is live today.
        </p>

        <div className="flex flex-wrap items-center gap-3.5 pt-1.5">
          <a
            href="#projects"
            className="btn-3d inline-flex min-h-[52px] items-center gap-2.5 rounded-xl px-6 font-semibold"
          >
            View projects <ArrowRight size={18} aria-hidden />
          </a>
          <a
            href={profile.resume}
            download
            className="inline-flex min-h-[52px] items-center gap-2.5 rounded-xl border border-line-strong px-6 font-semibold text-white transition-colors hover:border-violet"
          >
            <Download size={18} aria-hidden /> Download résumé
          </a>
          <a href={profile.github} aria-label="GitHub profile" className={iconLink}>
            <GitHubIcon />
          </a>
          <a href={profile.linkedin} aria-label="LinkedIn profile" className={iconLink}>
            <LinkedInIcon />
          </a>
        </div>
      </div>

      <aside
        aria-labelledby="proof-title"
        className="card-3d flex w-full max-w-[400px] flex-col gap-4 rounded-3xl p-6 lg:justify-self-end"
      >
        <p id="proof-title" className="font-mono text-[12px] uppercase tracking-[0.12em] text-muted">
          On GitHub, verifiable
        </p>
        <ul className="flex flex-col divide-y divide-line">
          {proof.map((item) => (
            <li key={item.label} className="flex items-baseline justify-between gap-4 py-3 first:pt-0 last:pb-0">
              <div className="flex flex-col gap-0.5">
                <span className="font-display text-[26px] font-bold leading-none text-white">
                  {item.value}
                </span>
                <span className="text-[14px] text-muted">{item.label}</span>
              </div>
              {item.href && (
                <a
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex shrink-0 items-center gap-1 font-mono text-[12px] text-violet-tint hover:text-white"
                >
                  see it <ArrowUpRight size={12} aria-hidden />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              )}
            </li>
          ))}
        </ul>
        <p className="font-mono text-[12px] text-subtle">
          Electrical engineer → software · counts as of Dec 30, 2026
        </p>
      </aside>
    </section>
  );
}
