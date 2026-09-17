import { about } from "@/data/portfolio";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

export default function About() {
  return (
    <section id="about" className="section-shell py-16 sm:py-20 lg:py-28">
      <SectionHeading kicker="About" title="A Fullstack developer building toward AI-enabled systems" />

      <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-[1.4fr_1fr]">
        <div className="space-y-5">
          {about.paragraphs.map((p, i) => (
            <Reveal key={i} delay={i * 0.08}>
              <p className="text-lg leading-relaxed text-muted">{p}</p>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.15}>
          <div className="space-y-4">
            {about.highlights.map((h) => (
              <div
                key={h.label}
                className="rounded-xl border border-line bg-surface p-5"
              >
                <p className="label-tag">{h.label}</p>
                <p className="mt-1.5 text-[15px] leading-snug text-ink">{h.value}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
