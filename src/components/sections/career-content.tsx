import { experiences } from "@/constants/portfolio-data";

export function CareerContent() {
  return (
    <div>
      {experiences.map((job, i) => (
        <div
          key={`${job.company}-${job.period}`}
          className={`grid grid-cols-1 gap-2 py-5 sm:grid-cols-[140px_1fr] sm:gap-5 ${
            i > 0 ? "border-t border-border" : "pt-2"
          }`}
        >
          <div className="font-mono text-xs text-muted-foreground sm:pt-1">
            {job.period}
          </div>

          <div className="relative border-l border-border pl-5">
            <span
              aria-hidden="true"
              className="absolute -left-1 top-1.5 h-2 w-2 rounded-full bg-primary"
            />
            <h3 className="font-sans text-base font-semibold">
              {job.title}
              {job.current && (
                <span className="ml-2 font-mono text-xs text-accent">
                  · Current
                </span>
              )}
            </h3>

            <div className="mt-0.5 flex flex-wrap items-center gap-x-2 font-mono text-sm">
              <span className="text-primary">{job.company}</span>
              {job.type && <span className="text-accent">· {job.type}</span>}
              {job.location && (
                <span className="text-muted-foreground">· {job.location}</span>
              )}
            </div>

            <ul className="mt-2 max-w-135 list-none space-y-1 pl-1 text-[15px] leading-relaxed text-foreground/80">
              {job.description.map((point) => (
                <li key={point} className="flex gap-2.5">
                  <span
                    aria-hidden="true"
                    className="mt-[0.65em] h-1.5 w-1.5 shrink-0 bg-muted-foreground/70"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {job.tech.map((tech) => (
                <span
                  key={tech}
                  className="border border-border px-2 py-0.5 font-mono text-xs text-muted-foreground transition-colors hover:border-primary hover:text-foreground"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
