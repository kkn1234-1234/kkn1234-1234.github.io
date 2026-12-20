# Marla Karthikeyan, portfolio

Personal site with two project case studies, a research page and a downloadable resume.
Built with Next.js (App Router), React, TypeScript and Tailwind CSS. Every page is static; the only server code is the optional contact form.

![Social image showing the name and the bead figure](public/opengraph-image.png)

## The idea

The figure on the home page shows why a perfect model score can mislead. Each thread is a video of one person and each bead is a frame. Split the frames at random and most test frames have a near-identical training frame. Split by person and none do. The data is simulated and the percentages are measured from that simulation.

## Run it locally

You need Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm run build:pages` | Static build for GitHub Pages, written to `out` |
| `npm run start` | Serves the production build |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript check |

## Change the content

Text lives in `src/content`, so most updates need no component changes.

| To change | Edit |
| --- | --- |
| Name, role, email, links, hero, About, availability | `src/content/site.ts` |
| Projects and case studies | `src/content/projects.ts` |
| Research summaries and patent | `src/content/research.ts` |
| Full facial paralysis study | `src/app/research/facial-paralysis/page.tsx` |
| Education, internships, certifications | `src/content/background.ts` |
| Skills | `src/content/skills.ts` |
| Colours and type sizes | the tokens at the top of `src/app/globals.css` |

### Replace the resume

Overwrite `public/resume/Marla-Karthikeyan-Resume.pdf` and keep the file name. For a different name, also update `resume` in `src/content/site.ts`.

### Add a project

- **Short entry:** add an object to `smallerBuilds` in `src/content/projects.ts`.
- **Case study:** add an object to `caseStudies`. Its page, sitemap entry and metadata are created from the `slug`. Content is a list of blocks (`text`, `decisions`, `shots`, `table`, `list`, `figure`). Put screenshots in `src/assets` and import them at the top of the file.

The home page features the first two case studies by name in `src/components/sections/work.tsx`. Edit that file to feature a third.

### Replace the photo

Overwrite `src/assets/portrait.jpg` with a portrait of similar proportions and update its alt text in `src/components/sections/about.tsx`.

### Update the social image

Edit `design/social-image.html`, then capture it at 1200 by 630 and save it as `public/opengraph-image.png`. In Chrome: open DevTools, switch on the device toolbar, set 1200 by 630 at a pixel ratio of 1, then run "Capture screenshot" from the command menu. The alt text is `socialImage` in `src/content/site.ts`.

## Structure

```
design/            Source of the social image
public/            Social image and resume PDF
scripts/           GitHub Pages build
src/app/           Pages, metadata, icons, sitemap, robots, contact API
src/assets/        Photo and screenshots
src/components/    Interface components
  held-out/        The bead figure: server-drawn SVG, then canvas
  sections/        Home page sections
src/content/       All editable text
src/lib/           Figure geometry, bill splitting, form validation
```

## Contact form (optional)

Email links and a copy button always work. The form stays hidden until it can deliver, and it reports success only after the mail service accepts the message.

1. Create a [Resend](https://resend.com) account and verify a domain you own.
2. Create an API key.
3. Set `RESEND_API_KEY` and `CONTACT_FROM_EMAIL` (an address on that domain). See `.env.example`.
4. Redeploy. The form is added at build time, so a new build is needed.
5. Send yourself a message through the live form.

The API checks every field, rejects bots with a hidden field and a timing check, and limits each visitor to three messages in ten minutes. That limit is kept in memory per server instance. For stronger protection, add a Vercel Firewall rate limit on `/api/contact`.

## Deploy to GitHub Pages

`.github/workflows/deploy-pages.yml` builds and publishes the site on every push to `main`.

1. Give this folder its own repository (see step 1 under Vercel).
2. On GitHub, create an empty public repository named `YOUR-USERNAME.github.io`. The site will be at `https://YOUR-USERNAME.github.io/`. Any other name also works and is served at `https://YOUR-USERNAME.github.io/REPOSITORY/`.
3. Push this folder to `main` (see step 2 under Vercel). The first run can fail, because Pages isn't switched on yet.
4. In the repository, open **Settings**, then **Pages**, and set **Source** to **GitHub Actions**.
5. On the **Actions** tab, open **Deploy to GitHub Pages** and choose **Run workflow**. When it finishes, the deploy step shows the address.

The workflow reads the address and sub-path from the repository's Pages settings, so no paths need editing, including after adding a custom domain. Re-run it after such a change.

What differs from a server host:

- There is no contact form, because GitHub Pages can't run the API. Email links and the copy button are unaffected.
- Images are resized during the build by `scripts/export-images.mjs` instead of on request.
- The security headers in `next.config.ts` aren't sent, because GitHub Pages doesn't support custom headers.

A `route.server.ts` file is left out of this build.

## Deploy to Vercel

### 1. Give this folder its own repository

Check that Git will not use a repository from a parent folder:

```bash
git rev-parse --show-toplevel
```

If it prints any folder other than this one, or an error, run:

```bash
git init -b main
```

Then commit:

```bash
git add .
git commit -m "Add portfolio"
```

### 2. Push it to GitHub

Create an empty repository on GitHub, then:

```bash
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
git push -u origin main
```

### 3. Import it

1. Sign in at [vercel.com](https://vercel.com) with GitHub.
2. Choose **Add New**, then **Project**, and import the repository.
3. Keep the detected Next.js settings and deploy.

Each push to `main` then updates the live site.

## Use your own domain

1. In the Vercel project, open **Settings**, then **Domains**, and choose **Add Existing**.
2. Enter the domain, then add the DNS records Vercel shows at your registrar.
3. Wait for the domain to show as valid. Vercel issues the HTTPS certificate.
4. Redeploy so that canonical links, the sitemap and social previews use the new address. Set `NEXT_PUBLIC_SITE_URL` first if you want to force a specific one.

## After deploying

- Open the live address on a real phone and try every link.
- Paste the address into the [LinkedIn Post Inspector](https://www.linkedin.com/post-inspector/) to check the preview.
- Submit `/sitemap.xml` in Google Search Console.
- Run Lighthouse against the live address.

## Notes

- Screenshots and demos use fictional data. No patient images appear anywhere.
- Product logos come from [Simple Icons](https://simpleicons.org) and belong to their owners. The typeface is [Mona Sans](https://github.com/github/mona-sans) under the SIL Open Font License.
