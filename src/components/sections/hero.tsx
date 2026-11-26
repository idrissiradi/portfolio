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
          className="text-primary underline-offset-4 hover:underline"
          target="_blank"
        >
          Email
        </a>
        <a
          href={socialLinks.github}
          className="text-primary underline-offset-4 hover:underline"
          target="_blank"
        >
          GitHub
        </a>
        <a
          href={socialLinks.linkedin}
          className="text-primary underline-offset-4 hover:underline"
          target="_blank"
        >
          LinkedIn
        </a>
        <a
          href={socialLinks.x}
          className="text-primary underline-offset-4 hover:underline"
          target="_blank"
        >
          X
        </a>
      </div>
    </section>
  );
}
