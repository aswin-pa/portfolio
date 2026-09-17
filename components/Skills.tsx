import { skills } from "@/data/portfolio";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

export default function Skills() {
  return (
    <section id="skills" className="border-t border-line/60 bg-surface/40 py-16 sm:py-20 lg:py-28">
      <div className="section-shell">
        <SectionHeading
          kicker="Skills"
          title="Technologies I work with"
          description="Grounded in fullstack development, with a growing foundation in AI/ML and LLM-based tooling."
        />

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2">
          {skills.map((group, i) => (
            <Reveal key={group.category} delay={i * 0.06}>
              <div className="h-full rounded-xl border border-line bg-surface p-6 transition-colors hover:border-signal-dim">
                <h3 className="font-display text-base font-medium text-ink">
                  {group.category}
                </h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-md border border-line bg-surface-raised px-3 py-1.5 font-mono text-[13px] text-muted transition-colors hover:border-signal-soft hover:text-signal-soft"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
