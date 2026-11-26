import { socialLinks } from "@/constants/portfolio-data";

export function Hero() {
  return (
    <section className="mx-auto max-w-180 px-6 pb-12 pt-6">
      <div className="mb-4 font-mono text-[13px] text-accent">
        AI Engineer | Data Science & Machine Learning
      </div>

      <h1 className="font-display text-[clamp(38px,6vw,56px)] font-normal leading-[1.1] tracking-wide">
        Ahmed Idrissi Radi
      </h1>

      <p className="mt-5 max-w-140 font-sans text-[17px] leading-relaxed text-foreground/85">
        Based in Marrakech, Morocco. I build AI-powered applications and
        intelligent systems, focusing on LLMs, Agentic AI, RAG, and Applied
        Machine Learning, backed by solid software engineering foundations.
      </p>

      <div className="mt-6 flex flex-wrap gap-5 font-mono text-[13px]">
        <a
          href={`mailto:${socialLinks.email}`}
          className="inline-flex min-h-11 items-center text-primary underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-2"
        >
          Email
        </a>
        <a
          href={socialLinks.github}
          className="inline-flex min-h-11 items-center text-primary underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-2"
          target="_blank"
          rel="noopener noreferrer"
        >
          GitHub
        </a>
        <a
          href={socialLinks.linkedin}
          className="inline-flex min-h-11 items-center text-primary underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-2"
          target="_blank"
          rel="noopener noreferrer"
        >
          LinkedIn
        </a>
        <a
          href={socialLinks.x}
          className="inline-flex min-h-11 items-center text-primary underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-2"
          target="_blank"
          rel="noopener noreferrer"
        >
          X
        </a>
        <a
          href={socialLinks.cv}
          className="inline-flex min-h-11 items-center text-primary underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-2"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="View CV (opens in a new tab)"
        >
          View CV
        </a>
      </div>
    </section>
  );
}
