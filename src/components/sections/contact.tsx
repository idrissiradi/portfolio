import { socialLinks } from "@/constants/portfolio-data";

export function Contact() {
  return (
    <section className="mx-auto max-w-180 px-6 py-14">
      <h2
        id="contact"
        className="mb-4 font-mono text-sm text-accent uppercase tracking-wide"
      >
        Contact
      </h2>

      <p className="max-w-140 font-sans text-[16px] leading-relaxed text-foreground/85">
        Interested in working together? I'm open to full-time opportunities in
        AI Engineering, Applied AI, Python development, and Data Science —
        on-site, hybrid, remote, or relocation. The fastest way to reach me is
        by email.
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
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center text-primary underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-2"
        >
          GitHub
        </a>
        <a
          href={socialLinks.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center text-primary underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-2"
        >
          LinkedIn
        </a>
        <a
          href={socialLinks.x}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center text-primary underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-2"
        >
          X
        </a>
        <a
          href={socialLinks.cv}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="View CV (opens in a new tab)"
          className="inline-flex min-h-11 items-center text-primary underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-2"
        >
          View CV
        </a>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="px-6 py-8 text-center font-mono text-[11px] text-muted-foreground">
      © 2026 idradi.com — Built with passion and a lot of coffee ☕
    </footer>
  );
}
