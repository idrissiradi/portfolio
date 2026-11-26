import { Star } from "lucide-react";
import { projects } from "@/constants/portfolio-data";

export function ProjectsContent() {
  return (
    <div>
      {projects.map((project, i) => (
        <div
          key={project.title}
          className={`py-4 ${i > 0 ? "border-t border-border" : "pt-1"}`}
        >
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            {project.link ? (
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="text-base font-semibold text-foreground transition-colors hover:text-primary"
              >
                {project.title} ↗
              </a>
            ) : (
              <div className="text-base font-semibold">{project.title}</div>
            )}

            {project.featured && (
              <span className="inline-flex items-center gap-1 font-mono text-xs text-accent">
                <Star className="h-3 w-3 fill-current" />
                Featured
              </span>
            )}
          </div>

          <p className="mt-2 max-w-150 text-[15px] leading-relaxed text-foreground/80">
            {project.description}
          </p>

          {project.metrics?.length > 0 && (
            <dl className="mt-4 grid grid-cols-1 gap-3 min-[480px]:grid-cols-3">
              {project.metrics.slice(0, 3).map((metric) => (
                <div key={metric.key} className="border-l border-primary pl-3">
                  <dt className="font-mono text-xs text-muted-foreground">
                    {metric.key.toLowerCase()}
                  </dt>
                  <dd className="mt-0.5 font-mono text-sm font-semibold text-primary">
                    {metric.value}
                  </dd>
                </div>
              ))}
            </dl>
          )}

          <div className="mt-2.5 flex flex-wrap gap-1.5">
            {project.tech.map((tech) => (
              <span
                key={tech}
                className="border border-border px-2 py-0.5 font-mono text-xs text-muted-foreground transition-colors hover:border-primary hover:text-foreground"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
