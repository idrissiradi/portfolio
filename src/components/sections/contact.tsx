import { socialLinks } from "@/constants/portfolio-data";

export function Contact() {
  return (
    <section className="mx-auto max-w-180 px-6 py-14">
      <div className="mb-4 font-mono text-sm text-accent uppercase tracking-wide">
        Contact
      </div>

      <p className="max-w-140 font-sans text-[16px] leading-relaxed text-foreground/85">
        Interested in working together? I'm open to full-time opportunities in
        I'm open to full-time opportunities in AI Engineering, Applied AI,
        Python development, and Data Science — on-site, hybrid, remote, or
        relocation. fastest way to reach me is by email.
      </p>

      <div className="mt-6 flex flex-wrap gap-5 font-mono text-[13px]">
        <a
          href={`mailto:${socialLinks.email}`}
          className="text-primary underline-offset-4 hover:underline"
        >
          Email
        </a>
        <a
          href={socialLinks.github}
          target="_blank"
          rel="noopener noreferrer"
          className="text-primary underline-offset-4 hover:underline"
        >
          GitHub
        </a>
        <a
          href={socialLinks.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="text-primary underline-offset-4 hover:underline"
        >
          LinkedIn
        </a>
        <a
          href={socialLinks.x}
          target="_blank"
          rel="noopener noreferrer"
          className="text-primary underline-offset-4 hover:underline"
        >
          X
        </a>
        <a
          href={socialLinks.cv}
          target="_blank"
          rel="noopener noreferrer"
          className="text-primary underline-offset-4 hover:underline"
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
