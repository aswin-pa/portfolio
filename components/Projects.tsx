"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Github, X } from "lucide-react";
import { projects, type Project } from "@/data/portfolio";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

export default function Projects() {
  const [active, setActive] = useState<Project | null>(null);

  return (
    <section id="projects" className="section-shell py-16 sm:py-20 lg:py-28">
      <SectionHeading
        kicker="Projects"
        title="Things I've built"
        description="A selection of full-stack and applied AI projects — each one solving a concrete problem end to end."
      />

      <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, i) => (
          <Reveal key={project.slug} delay={i * 0.08}>
            <div
              role="button"
              tabIndex={0}
              onClick={() => setActive(project)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setActive(project);
                }
              }}
              aria-label={`View details for ${project.name}`}
              className="group flex h-full w-full cursor-pointer flex-col rounded-2xl border border-line bg-surface p-6 text-left transition-all hover:-translate-y-1 hover:border-signal-dim hover:shadow-[0_20px_50px_-25px_rgba(57,255,136,0.3)]"
            >
              <div className="flex items-start justify-between gap-3">
                <h3 className="font-display text-lg font-medium text-ink">
                  {project.name}
                </h3>
                <div className="flex shrink-0 items-center gap-2">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      aria-label={`Open ${project.name} on GitHub`}
                      className="rounded-lg p-1.5 text-faint transition-colors hover:bg-surface-raised hover:text-signal-soft"
                    >
                      <Github size={17} />
                    </a>
                  )}
                  <ArrowUpRight
                    size={18}
                    aria-hidden="true"
                    className="text-faint transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-signal-soft"
                  />
                </div>
              </div>
              <p className="mt-3 flex-1 text-[15px] leading-relaxed text-muted">
                {project.description}
              </p>
              <div className="mt-5 flex flex-wrap gap-1.5">
                {project.tech.slice(0, 4).map((t) => (
                  <span
                    key={t}
                    className="rounded-md bg-surface-raised px-2.5 py-1 font-mono text-[11.5px] text-muted"
                  >
                    {t}
                  </span>
                ))}
                {project.tech.length > 4 && (
                  <span className="rounded-md px-2.5 py-1 font-mono text-[11.5px] text-faint">
                    +{project.tech.length - 4}
                  </span>
                )}
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      <AnimatePresence>
        {active && (
          <ProjectModal project={active} onClose={() => setActive(null)} />
        )}
      </AnimatePresence>
    </section>
  );
}

function ProjectModal({
  project,
  onClose,
}: {
  project: Project;
  onClose: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`${project.name} details`}
    >
      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 12, scale: 0.98 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-line bg-surface p-8"
      >
        <div className="flex items-start justify-between gap-4">
          <h3 className="font-display text-2xl font-semibold text-ink">
            {project.name}
          </h3>
          <button
            onClick={onClose}
            aria-label="Close dialog"
            className="rounded-full p-1.5 text-muted transition-colors hover:bg-surface-raised hover:text-ink"
          >
            <X size={20} />
          </button>
        </div>

        <div className="mt-6 space-y-6">
          <div>
            <p className="label-tag mb-2">Problem</p>
            <p className="text-[15px] leading-relaxed text-muted">{project.problem}</p>
          </div>
          <div>
            <p className="label-tag mb-2">Solution</p>
            <p className="text-[15px] leading-relaxed text-muted">{project.solution}</p>
          </div>
          <div>
            <p className="label-tag mb-2">Key features</p>
            <ul className="space-y-1.5">
              {project.features.map((f) => (
                <li key={f} className="flex gap-2 text-[15px] leading-relaxed text-muted">
                  <span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-signal-soft" />
                  {f}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="label-tag mb-2">Technology</p>
            <div className="flex flex-wrap gap-1.5">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="rounded-md bg-surface-raised px-2.5 py-1 font-mono text-[12px] text-muted"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>

        {(project.github || project.demo) && (
          <div className="mt-8 flex gap-3 border-t border-line pt-6">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm text-ink hover:border-signal-soft hover:text-signal-soft"
              >
                <Github size={16} /> View code
              </a>
            )}
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-ink px-4 py-2 text-sm text-canvas"
              >
                Live demo <ArrowUpRight size={16} />
              </a>
            )}
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}
