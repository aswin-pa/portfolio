import { certifications, training } from "@/data/portfolio";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import { Award } from "lucide-react";

export default function Certifications() {
  return (
    <section id="certifications" className="section-shell py-16 sm:py-20 lg:py-28">
      <SectionHeading kicker="Training & certifications" title="Continued learning" />

      <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-[1.3fr_1fr]">
        <div className="space-y-5">
          {training.map((t) => (
            <Reveal key={t.name}>
              <div className="rounded-xl border border-line bg-surface p-6">
                <p className="font-mono text-[13px] text-faint">{t.dates}</p>
                <h3 className="mt-1 font-display text-lg font-medium text-ink">
                  {t.name}
                </h3>
                <p className="text-[15px] text-signal-soft">{t.org}</p>
                <ul className="mt-3 space-y-1.5">
                  {t.points.map((p) => (
                    <li key={p} className="flex gap-2 text-[14.5px] leading-relaxed text-muted">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-signal-soft" />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="space-y-4">
          {certifications.map((cert, i) => (
            <Reveal key={cert.name} delay={i * 0.06}>
              <div className="flex items-start gap-4 rounded-xl border border-line bg-surface p-5">
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-surface-raised text-signal-soft">
                  <Award size={17} />
                </span>
                <div>
                  <h3 className="text-[15px] font-medium text-ink">{cert.name}</h3>
                  <p className="mt-0.5 text-[13.5px] text-muted">{cert.org}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
