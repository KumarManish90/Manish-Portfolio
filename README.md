# Manish Kumar Portfolio

A premium, responsive single-page developer portfolio built with React, Vite, TypeScript, Tailwind CSS, Framer Motion and Lucide icons.

## Run locally

```bash
npm install
npm run dev
```

Use `npm run typecheck`, `npm run lint`, and `npm run build` before deployment.

## Replace placeholders

All replaceable information lives in `src/data/portfolio.ts`.

- **Photo:** put the final image in `public/images/`, then change `profile.photo` (for example, `/images/manish.jpg`). Keep a portrait-oriented crop for the existing frame.
- **Project links:** set each project's `link` value. Empty links remain visible but disabled.
- **GitHub and LinkedIn:** set `profile.github` and `profile.linkedin` to complete HTTPS URLs.
- **Email:** set `profile.email` to the email address only; the interface creates the `mailto:` link.
- **Resume:** put the PDF in `public/resume/`, then set `profile.resume` (for example, `/resume/manish-kumar-resume.pdf`).

None of these replacements require layout, component, or animation changes.
