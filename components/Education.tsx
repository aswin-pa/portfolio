import { education } from "@/data/portfolio";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

export default function Education() {
  return (
    <section id="education" className="border-t border-line/60 bg-surface/40 py-16 sm:py-20 lg:py-28">
      <div className="section-shell">
        <SectionHeading kicker="Education" title="Academic background" />

        <ol className="mt-12 space-y-0">
          {education.map((item, i) => (
            <Reveal key={item.degree} delay={i * 0.08}>
              <li className="relative flex gap-6 pb-10 last:pb-0">
                <div className="flex flex-col items-center">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line bg-surface font-mono text-xs text-signal-soft">
                    {i + 1}
                  </span>
                  {i < education.length - 1 && (
                    <span className="mt-2 w-px flex-1 bg-line" />
                  )}
                </div>
                <div className="pb-2">
                  <p className="font-mono text-[13px] text-faint">{item.dates}</p>
                  <h3 className="mt-1 font-display text-lg font-medium text-ink">
                    {item.degree}
                  </h3>
                  <p className="mt-1 text-[15px] text-muted">{item.institution}</p>
                  {item.detail && (
                    <p className="mt-1 text-[14px] text-faint">{item.detail}</p>
                  )}
                </div>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
