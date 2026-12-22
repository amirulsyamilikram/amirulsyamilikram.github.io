# How to Update Your Portfolio (No Coding Background Needed)

Your website lives at `https://amirulsyamilikram.github.io/`. Every word, photo, project, and PDF on the site comes from a small set of plain-text files inside this folder.

## 1. Edit Your Bio, CGPA, Jobs, Certificates, or Contact Info
Open `src/data/profile.ts` in Notepad or VS Code and edit the text inside quotes (`'...'`):
- Update `availability` or `education[0].cgpa` when you graduate.
- Update `email`, `linkedinUrl`, or `cvPdfPath` anytime.
- Add a new certificate inside `certifications: [ ... ]` by copying one block and changing the title, issuer, and date.

## 2. Add or Edit a Project or PDF Blueprint
Open `src/data/projects.ts`:
- Each project block has a `title`, `summary`, `specs`, `photos`, `deliverables`, and optional `blueprint` (`pdfPath`).
- Drop new images inside `public/images/<folder>/` (keep filenames lowercase with hyphens, like `my-photo.jpg`).
- Drop new PDF blueprints or reports inside `public/docs/`.
- Replace your CV PDF by overwriting `public/cv/Amirul-Syamil-Ikram-CV.pdf` (keeping the exact same filename updates the Download CV button everywhere automatically).

## 3. Preview Changes on Your PC (Optional Test)
Open PowerShell inside `C:\Users\amiru\Documents\Codex\Website-Studio\sites\portofolio` and run:
```powershell
npm.cmd run dev
```
Open `http://localhost:4321/` in Brave to check your changes live. Press `Ctrl + C` when done.

## 4. Publish Updates Live to GitHub Pages (24/7 Free Hosting)
1. Open **GitHub Desktop**.
2. Make sure the repository `amirulsyamilikram.github.io` is selected.
3. Type a short summary (for example, `Update CV and CGPA`).
4. Click **Commit to main**, then click **Push origin**.
5. GitHub Actions rebuilds and publishes your live website automatically in about 1 minute. You do not need to keep your PC turned on.
