import { certificates } from "@/constants/portfolio-data";

const certificatesByIssuer = certificates.reduce<
  Record<string, typeof certificates>
>((groups, certificate) => {
  (groups[certificate.issuer] ??= []).push(certificate);
  return groups;
}, {});

export function CertificatesContent() {
  return (
    <div>
      {Object.entries(certificatesByIssuer).map(
        ([issuer, issuerCertificates], groupIndex) => (
          <section
            key={issuer}
            className={
              groupIndex > 0 ? "mt-5 border-t border-border pt-4" : "pt-1"
            }
          >
            <h3 className="mb-1 font-mono text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              {issuer}
            </h3>
            {issuerCertificates.map((cert, index) => (
              <div
                key={cert.title}
                className={`py-3 ${index > 0 ? "border-t border-border" : ""}`}
              >
                {cert.credentialUrl ? (
                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-base font-semibold hover:text-primary"
                  >
                    {cert.title} ↗
                  </a>
                ) : (
                  <div className="text-base font-semibold">{cert.title}</div>
                )}

                <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[13px] text-muted-foreground">
                  <span className="text-accent">{cert.type}</span>
                  <span>·</span>
                  <span>{cert.date}</span>
                </div>

                {cert.description && (
                  <p className="mt-1.5 max-w-140 text-sm leading-relaxed text-foreground/75">
                    {cert.description}
                  </p>
                )}
              </div>
            ))}
          </section>
        ),
      )}
    </div>
  );
}
