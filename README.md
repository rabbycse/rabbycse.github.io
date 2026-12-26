# Md Rabby Hasan — Portfolio

A premium editorial portfolio built with Next.js App Router, TypeScript, Tailwind CSS 4, and Lucide icons. Static export; no database, paid API, or server required. All photos and project visuals are supplied by Rabby or extracted from his project reports; no fabricated portfolio credentials.

## Run locally (Mac / Windows / Linux)

Install Node.js 22 LTS and Git. In the extracted folder:

```bash
npm ci
npm run check
npm run dev
```

Open http://localhost:3000. Build for deployment with `npm run build`; output is `out/`. To review the static export locally, run `python3 -m http.server 3000 --directory out` after stopping the development server.

## GitHub Pages — static hosting

Portfolio URL: https://rabbycse.github.io/

The GitHub Pages deployment workflow in `.github/workflows/pages.yml` builds the static export and deploys `out/` on every push to `main`. Set the repository Pages source to **GitHub Actions** (Settings → Pages). The workflow uses the correct production site origin for SEO.

For local development, use `npm ci` and `npm run dev`. The project is also compatible with Render Static Sites via the included `render.yaml`.

Official docs: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

## Update the portfolio from GitHub

Every commit to main triggers GitHub Pages automatic deployment. You can use GitHub's file editor (pencil icon) or edit locally and push. Keep the JSON valid; the validation and deployment workflows catch missing assets.

| File | What to update |
| --- | --- |
| content/profile.json | Bio, contact, portrait, résumé, availability, video |
| content/projects.json | Project cards and case studies |
| content/skills.json | Skill categories and items |
| content/education.json | Education and semester SGPAs |
| content/certificates.json | Achievements and certificate visuals |
| content/socials.json | Professional profile URLs |
| content/gallery.json | Personal photographs and captions |
| content/research.json | Research section (currently hidden) |
| content/experience.json | Experience section (currently hidden) |

Images go in `public/images/`, and their JSON paths begin with `/images/`. To add a project, duplicate one JSON object, give it a unique lowercase slug, update its details and image path, and commit. Static case-study routes are derived automatically from the JSON. Set `featured: true` for homepage highlights. Use empty strings for missing URLs/images/dates, and describe the true status (concept, coursework, prototype, deployed, etc.).

Enable research or experience only when ready:

```json
{
  "enabled": true,
  "items": [
    {
      "title": "Your real title here",
      "date": "2027",
      "detail": "Describe your role, work and current status accurately.",
      "url": ""
    }
  ]
}
```

Replace the example text before enabling. Sections are automatically added to the homepage and navigation. Never put confidential research in a public repository, even if the section is disabled.

To update the CV, replace `public/resume/Rabby_Hasan_CV.pdf` with your revised public-safe PDF. To change LinkedIn preview artwork, replace `public/images/og.png` (1200×630). Fonts are local OFL-licensed and their licenses are included.

## Privacy and factual notes

- The 3.67/4.00 displayed value is the arithmetic average of seven SGPAs, not credit-weighted official CGPA.
- ArenaFlowCluster is the confirmed finalist project; EcoTwin ESG is a separate hackathon project.
- DIU CampusCare is a proposed system; NIRAPOD is a concept. Simulated data and payment flows are labeled.
- Public contact is via professional social profiles. The master PDF, archive, academic account screenshots, standalone IDs, direct email addresses, phone, date of birth, and reference contact details are excluded. The downloadable CV is a public-safe copy with the original content and design preserved except for removal of private contact information and references; the CV reports CGPA 3.65 and the site separately shows the unweighted SGPA average 3.67.
- Certificates that contain student ID are represented by accurate textual entries instead of uploading the originals. AWS and finalist credential images are included.
- Missing repository URLs are omitted rather than fabricated. GitHub and academic links were sourced from the supplied Master Profile; external account availability may change.
- Review group photos with your teammates before public deployment. No live tracking, paid analytics, or secret credentials are included.
- Research and experience are empty and disabled as requested. Video résumé opens on YouTube; the site does not load third-party video until the user clicks.

## Validation

```bash
npm run check
npm run typecheck
npm run build
```

GitHub Actions runs content validation and a static build on pushes and pull requests.

### Included local preview and test results

The archive includes the already-built `out/` directory for a quick private preview without installing npm packages. Run `python3 -m http.server 3000 --directory out` from this folder and open http://localhost:3000. The build's preview metadata uses localhost until a production origin is configured. The `out/` folder is ignored by Git; Render rebuilds it from source.

Verified on December 27, 2026:
- Content validation: all 11 projects, local assets and URL formats; mean SGPA 3.67.
- Next.js optimized production build and TypeScript type checking succeeded.
- Headless Chromium: desktop (1440px) and mobile (390px), no horizontal overflow at the tested mobile width; light/dark persistence; catalog filters, all 11 static case-study URLs; lightbox opening, Escape/click closing; mobile navigation; PDF response; no local request or page errors.
- Research and experience sections are not rendered by default.
- Original private documents are not present. The user-supplied replacement CV is the sole exception to the site public-data review described above.

External social and credential links were copied from the supplied profile and not individually live-verified. The GitHub Pages deployment and LinkedIn crawler preview can be checked at the live URL after publishing.

### One-command publishing from your Mac

After reviewing the public résumé and assets, install the official GitHub CLI with `brew install gh` if needed. From the repository folder run `bash scripts/deploy-github-pages.sh`. Authenticate as `rabbycse` and approve publication when prompted. The script refuses a different login, a different Git remote, a private existing repository, or a non-main branch. It never force-pushes. It starts the Pages deployment through GitHub Actions.
