# Jeff Dsouza — Portfolio

Complete React + TypeScript + Vite portfolio source, exported from the latest hosted version (version 8). It retains all existing copy, visual design, certifications, projects, profile portrait, demo URLs, resume, contact details, theme interactions and responsive styles. The GitHub Pages compatibility changes are limited to relative local asset paths, Vite's relative base, this README and the deployment workflow.

## Files

- `src/main.tsx` — portfolio content, navigation, theme, project dialogs, contact and download behavior
- `src/style.css` — all styling, responsive layouts, motion and themes
- `public/portrait-hd.webp` — original high-definition portfolio portrait
- `public/Jeff_Dsouza_Resume.pdf` — original resume PDF
- `public/Global_Univ_Analysis.pdf` — university analysis project PDF
- `public/university-dashboard.png` — project dashboard image
- `public/favicon.svg` — site icon
- `index.html`, `vite.config.ts`, `tsconfig.json` — app entry point and build setup
- `package.json`, `package-lock.json` — complete dependency declarations and locked versions
- `.github/workflows/deploy.yml` — automatic build and deployment
- `.gitignore` — excludes generated, temporary and machine-specific files

The ChatGPT-specific hosting manifest and repository authentication information are not required for GitHub Pages and are not included. Dependencies and the build output are regenerated from the source; they are not committed.

## Publish on GitHub Pages (free)

1. Download and extract the ZIP. Open the extracted project folder, the one containing `package.json`. On macOS, press Command + Shift + Period in Finder to show hidden files such as `.github` and `.gitignore`.
2. In GitHub, create a new **public** repository named `jeff-dsouza.github.io` if your username is `jeff-dsouza`. If your username is different, use your actual username followed by `.github.io`. Keep the repo empty (no initial README, .gitignore, or license). If that repository already exists, use it only if it is intended for your portfolio, or choose a separate repository named `portfolio`.
3. Upload the entire project's contents, including `.github/workflows/deploy.yml` and `.gitignore`, to the repository's `main` branch. Do not upload the ZIP itself or the enclosing project folder as a nested directory. For a reliable upload, use GitHub Desktop or the Git commands below.
4. Go to your repository's **Settings → Pages → Build and deployment → Source** and select **GitHub Actions**.
5. Open the **Actions** tab. Select **Build and deploy portfolio to GitHub Pages** and manually **Run workflow** on main if necessary. Wait for the run to succeed. Your website URL appears in Pages settings and the deployment job.
6. Open the published site and verify both themes, resume download, dashboard PDF, both Streamlit links, and the contact buttons. Streamlit apps are separately hosted and may still sleep.

### Using GitHub Desktop on the Mac

Sign in to GitHub Desktop. You can create a new repository directly from the extracted source folder with GitHub Desktop (File → Add Local Repository, then create a repository in that folder if prompted). Commit all files, including the hidden workflow, then publish as a **public** repository named your actual username + `.github.io`. If you already created an empty repo on GitHub, clone it in GitHub Desktop and copy the extracted project contents into its local folder instead. Commit and push from Desktop, then continue with the Pages setup above.

### Using Terminal instead

Create the empty repository on GitHub first, copy the HTTPS URL, and run the following in the extracted folder (substitute your actual username/repo as needed).

```sh
git init -b main
git add .
git commit -m "Initial portfolio website"
git remote add origin https://github.com/jeff-dsouza/jeff-dsouza.github.io.git
git push -u origin main
```

Authenticate with GitHub when prompted using a supported Git credential method (GitHub Desktop is the simpler option if you have not configured Git authentication).

## Run locally

Install Node.js 24 LTS, then from the project folder:

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite.

To check the production build:

```sh
npm run build
npm run preview
```

The build and all static assets are generated into `dist/`. The workflow publishes that folder, not the raw TypeScript source.

## Update the website later

Edit the existing source files, test with `npm run build`, commit and push to `main`. GitHub Actions automatically rebuilds and republishes on every push. You can ask ChatGPT to produce future changes; share the repository or current source, then commit and push the changes. This export is not automatically synchronized with the original ChatGPT-hosted Site.

## Public access

For GitHub Free, the Pages repository is public. Your resume, project documents, portrait, email, phone and all source files will be accessible to visitors. Review them before publishing. The site does not require a contact form backend or any API keys. Its fonts load from Google Fonts, and its email, phone, LinkedIn, GitHub and Streamlit links are external. Visitors need their own email account or mail app to send messages.

Documentation:
- https://vite.dev/guide/static-deploy.html#github-pages
- https://docs.github.com/en/pages/quickstart
- https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site
