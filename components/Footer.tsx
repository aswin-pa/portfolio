import { Github, Linkedin, Mail } from "lucide-react";
import { personal } from "@/data/portfolio";

export default function Footer() {
  return (
    <footer className="border-t border-line/60 py-10">
      <div className="section-shell flex flex-col items-center gap-4 sm:flex-row sm:justify-between">
        <div>
          <p className="font-display text-base font-medium text-ink">{personal.name}</p>
          
        </div>

        <div className="flex items-center gap-5">
          <a href={personal.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="text-muted hover:text-ink">
            <Github size={18} />
          </a>
          <a href={personal.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="text-muted hover:text-ink">
            <Linkedin size={18} />
          </a>
          <a href={`mailto:${personal.email}`} aria-label="Email" className="text-muted hover:text-ink">
            <Mail size={18} />
          </a>
        </div>
      </div>
      <p className="section-shell mt-6 text-xs text-faint">
        © {new Date().getFullYear()} {personal.name}. All rights reserved.
      </p>
    </footer>
  );
}
