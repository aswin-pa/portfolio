# Aswin P A — Portfolio

A premium, animated personal portfolio built with Next.js, TypeScript, Tailwind CSS, and Framer Motion — generated entirely from Aswin P A's resume, with no invented experience, projects, or metrics.

## 1. Technologies used

- **Next.js 14** (App Router) + **React 18** + **TypeScript**
- **Tailwind CSS** for styling, with a custom design-token palette
- **Framer Motion** for scroll reveals, the hero load sequence, and the project modal
- **lucide-react** for icons
- Self-hosted Google Fonts via `next/font` (Space Grotesk, IBM Plex Sans, JetBrains Mono) — no layout shift, no external font requests at runtime

No backend, database, or CMS — content lives in one typed file (`data/portfolio.ts`).

## 2. Run it locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

Build for production:

```bash
npm run build
npm run start
```

## 3. Update the content

Everything on the site — your name, summary, skills, projects, education, certifications, and links — comes from **`data/portfolio.ts`**. Edit the values in that file and every section updates automatically. No component files need to change for a content edit.

For example, to add a new project, add an entry to the `projects` array:

```ts
{
  slug: "new-project",
  name: "New Project",
  description: "One-line summary shown on the card.",
  problem: "What problem this solves.",
  solution: "How you solved it.",
  features: ["Feature one", "Feature two"],
  tech: ["React", "Node.js"],
  github: "https://github.com/aswin-pa/new-project", // optional
  demo: "https://new-project.vercel.app",            // optional
}
```

`github` and `demo` are optional — omit either and the corresponding button is hidden automatically (the project modal never shows a fabricated link).

> **Note:** `RentInsight`, `SORT X`, and `ECommerce Store` currently point to placeholder GitHub URLs (`github.com/aswin-pa/...`) so the GitHub icon and "View code" button have something to link to. Replace each `github` value in `data/portfolio.ts` with your real repo URL before publishing.

## 4. Add project images

The current build intentionally ships without project screenshots, since none were provided — the project cards use typography and technology badges instead of placeholder images, so nothing looks like a fake screenshot.

To add real screenshots later:

1. Drop image files into `public/images/` (e.g. `public/images/rentinsight.png`).
2. Add an `image` field to the relevant project in `data/portfolio.ts`.
3. In `components/Projects.tsx`, render it with `next/image` at the top of the card, e.g.:

   ```tsx
   import Image from "next/image";
   // ...
   {project.image && (
     <Image
       src={project.image}
       alt={`${project.name} preview`}
       width={480}
       height={270}
       className="mb-4 rounded-lg border border-line"
     />
   )}
   ```

## 5. Connect the contact form

The contact form (`components/Contact.tsx`) is wired to POST to `NEXT_PUBLIC_FORM_ENDPOINT` but has no backend of its own, so no data goes anywhere until you set it.

1. Copy `.env.local.example` to `.env.local`.
2. Create a free endpoint at [Formspree](https://formspree.io) (or [Resend](https://resend.com), [EmailJS](https://www.emailjs.com)) and paste the URL into `NEXT_PUBLIC_FORM_ENDPOINT`.
3. Restart the dev server. The form will now deliver messages to your inbox.

Until this is set, the form shows a friendly note pointing visitors to your email directly — it never fails silently.

## 6. Replace the résumé file

Your résumé is already placed at `public/resume.pdf` and is wired to both the "Download resume" button in the hero and the footer. To update it, just replace that file with a new PDF of the same name.

## 7. Deploy to Vercel

1. Push this project to a GitHub repository.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repository.
3. Framework preset: **Next.js** (auto-detected) — no build settings need to change.
4. Add the environment variable `NEXT_PUBLIC_FORM_ENDPOINT` in the Vercel project settings (Settings → Environment Variables) if you've connected a form service.
5. Deploy. Vercel will give you a `*.vercel.app` URL; attach a custom domain from the same settings page if you have one.

## 8. Environment variables

| Variable | Required | Purpose |
|---|---|---|
| `NEXT_PUBLIC_FORM_ENDPOINT` | No | Endpoint the contact form POSTs to. Without it, the form displays a fallback message directing visitors to email you directly. |

## Project structure

```
app/
  layout.tsx        Root layout, fonts, SEO metadata
  page.tsx           Assembles all sections
  globals.css         Design tokens, base styles, reduced-motion support
  sitemap.ts          Dynamic sitemap

components/
  Navbar.tsx          Sticky nav, scroll-spy, mobile menu
  Hero.tsx            Hero section + animated code panel
  About.tsx
  Skills.tsx
  Projects.tsx        Project grid + detail modal
  Education.tsx       Education timeline
  Certifications.tsx  Training + certifications
  Contact.tsx         Contact links + configurable form
  Footer.tsx
  Reveal.tsx          Shared scroll-reveal wrapper
  SectionHeading.tsx  Shared section heading

data/
  portfolio.ts        All site content — single source of truth

public/
  resume.pdf          Downloadable résumé
  robots.txt
```

## Notes on content accuracy

Every fact on this site — projects, skills, education, dates, certifications — is taken directly from the provided resume. No experience, job titles, metrics, testimonials, or client logos were invented. Because the resume shows academic projects and coursework rather than employer history, the site does not include a fabricated "Experience" timeline; instead it foregrounds projects, education, and certifications, per the resume's actual content.
