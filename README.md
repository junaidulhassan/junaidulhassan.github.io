# junaidulhassan.github.io

Academic website of Junaid Ul Hassan. A static React site built with Vite and
Tailwind CSS, deployed to <https://junaidulhassan.github.io/> by GitHub Actions.

## Run locally

Requires Node.js 22.12 or newer.

```bash
npm install
npm run dev       # development server at http://localhost:5173
npm run lint      # code checks
npm run build     # production build in dist/
npm run preview   # serve the production build at http://localhost:4173
```

## Deploy

First time only:

1. Create an empty public repository named exactly `junaidulhassan.github.io`,
   without a README or licence.
2. In that repository, open **Settings > Pages** and set **Source** to
   **GitHub Actions**.
3. Push this folder:

   ```bash
   git init -b main
   git add .
   git commit -m "Add academic website"
   git remote add origin https://github.com/junaidulhassan/junaidulhassan.github.io.git
   git push -u origin main
   ```

After that, every push to `main` lints, builds and publishes the site
([deploy.yml](.github/workflows/deploy.yml)). Progress is shown in the **Actions**
tab. If the first run failed because step 2 was missed, change the setting and
re-run the workflow.

`base` is `/` in [vite.config.js](vite.config.js) because this is a user site
served from the domain root. It would need to change only if the repository were
renamed.

## Update content

All text lives in `src/data/`. Components do not need to be edited.

| To change | Edit |
| --- | --- |
| Name, biography, links, photo, page title and description | `profile.js` |
| Research interests | `research.js` |
| Projects, including figures | `projects.js` |
| Publications | `publications.js` |
| Work experience | `experience.js` |
| Degrees | `education.js` |
| Skills | `skills.js` |
| Awards and certifications | `achievements.js` |

**Profile links.** `linkedin`, `github` and `googleScholar` in `profile.js` take a
full URL. Set one to `null` to hide that link.

**Photo.** Replace `public/images/profile.jpg` with another square image, about
500 × 500 px.

**Publications.** Add entries to the `publications` array, using the template at
the top of `publications.js`. Each entry has a type: published, preprint, ongoing
or report. The placeholder message disappears once there is an entry.

**CV.** Replace `public/cv/Junaid_Ul_Hassan_CV_Acad.pdf`, keeping the file name,
then regenerate the preview image:

```bash
pdftoppm -jpeg -jpegopt quality=82 -scale-to-x 520 -scale-to-y -1 \
  -f 1 -l 1 -singlefile \
  public/cv/Junaid_Ul_Hassan_CV_Acad.pdf public/images/cv-preview
```

If the page count changes, update `cv.format` in `profile.js`.

## Structure

```text
src/
  components/   reusable building blocks
  sections/     one file per page section
  data/         all site content
  hooks/        active section tracking for the navigation
  index.css     design tokens (colours, type) and base styles
public/         files served as they are: CV, images, favicon, robots.txt
```
