"use client";

import { motion } from "framer-motion";
import { ArrowDown, Github, Linkedin, Mail } from "lucide-react";
import { personal } from "@/data/portfolio";

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.09, delayChildren: 0.15 },
  },
};

const item = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex items-center overflow-hidden pt-28 pb-16 lg:min-h-screen lg:pt-16 lg:pb-0"
    >
      <div className="section-shell grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="max-w-xl"
        >
          <motion.div
            variants={item}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1.5"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-signal opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-signal" />
            </span>
            <span className="font-mono text-[13px] text-muted">{personal.status}</span>
          </motion.div>

          <motion.h1
            variants={item}
            className="text-4xl font-semibold leading-[1.08] sm:text-5xl lg:text-6xl"
          >
            {personal.name}
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-4 font-display text-xl text-signal-soft sm:text-2xl"
          >
            {personal.title}
          </motion.p>

          <motion.p variants={item} className="mt-6 max-w-prose text-lg leading-relaxed text-muted">
            {personal.intro}
          </motion.p>

          <motion.div variants={item} className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="rounded-full bg-ink px-6 py-3 text-sm font-medium text-canvas transition-transform hover:scale-[1.03] active:scale-[0.98]"
            >
              View my work
            </a>
            <a
              href={personal.resumeUrl}
              download
              className="rounded-full border border-line px-6 py-3 text-sm font-medium text-ink transition-colors hover:border-signal-soft hover:text-signal-soft"
            >
              Download resume
            </a>
          </motion.div>

          <motion.div variants={item} className="mt-10 flex items-center gap-5">
            <a
              href={personal.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="text-muted transition-colors hover:text-ink"
            >
              <Github size={20} />
            </a>
            <a
              href={personal.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="text-muted transition-colors hover:text-ink"
            >
              <Linkedin size={20} />
            </a>
            <a
              href={`mailto:${personal.email}`}
              aria-label="Send email"
              className="text-muted transition-colors hover:text-ink"
            >
              <Mail size={20} />
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="relative hidden lg:block"
        >
          <CodePanel />
        </motion.div>
      </div>

      <a
        href="#about"
        aria-label="Scroll to about section"
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 text-faint transition-colors hover:text-muted sm:block"
      >
        <ArrowDown size={20} className="animate-bounce" />
      </a>
    </section>
  );
}

function CodePanel() {
  const lines: { indent: number; content: React.ReactNode }[] = [
    { indent: 0, content: <span className="text-muted">const developer = {"{"}</span> },
    {
      indent: 1,
      content: (
        <span>
          <span className="text-signal-soft">name:</span> <Str>&quot;Aswin P A&quot;</Str>,
        </span>
      ),
    },
    {
      indent: 1,
      content: (
        <span>
          <span className="text-signal-soft">role:</span> <Str>&quot;Fullstack Developer&quot;</Str>,
        </span>
      ),
    },
    {
      indent: 1,
      content: (
        <span>
          <span className="text-signal-soft">stack:</span> [<Str>&quot;MERN&quot;</Str>, <Str>&quot;JAVA&quot;</Str>, <Str>&quot;Python&quot;</Str>, <Str>&quot;SQL&quot;</Str>],
        </span>
      ),
    },
    {
      indent: 1,
      content: (
        <span>
          <span className="text-signal-soft">exploring:</span> [<Str>&quot;AI Integrations&quot;</Str>, <Str>&quot;LLM&quot;</Str>, <Str>&quot;RAG&quot;</Str>],
        </span>
      ),
    },
    {
      indent: 1,
      content: (
        <span>
          <span className="text-signal-soft">basedIn:</span> <Str>&quot;Kerala, India&quot;</Str>,
        </span>
      ),
    },
    { indent: 0, content: <span className="text-muted">{"}"}</span> },
  ];

  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-surface shadow-[0_30px_80px_-30px_rgba(0,0,0,0.6)]">
      <div className="flex items-center gap-2 border-b border-line bg-surface-raised px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        <span className="ml-3 font-mono text-xs text-faint">profile.ts</span>
      </div>
      <div className="p-6 font-mono text-[13.5px] leading-7">
        {lines.map((line, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: 0.6 + i * 0.08 }}
            style={{ paddingLeft: `${line.indent * 1.25}rem` }}
          >
            {line.content}
          </motion.div>
        ))}
        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.3 }}
          className="mt-1 inline-block h-4 w-2 bg-signal-soft align-middle animate-blink"
        />
      </div>
    </div>
  );
}

function Str({ children }: { children: React.ReactNode }) {
  return <span className="text-signal">{children}</span>;
}
