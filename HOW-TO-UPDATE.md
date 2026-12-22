# How to Update Your Portfolio

Your website lives at `https://amirulsyamilikram.github.io/`. Every paragraph, photo, project, and PDF comes from plain files inside this folder.

## 1. Edit Your Bio, Jobs, Education, or Contact Details
Open `src/data/profile.ts` in Notepad or VS Code and change the text inside quotes (`'...'`):
- Update `email`, `linkedinUrl`, or `cvPdfPath` anytime.
- Update your CGPA inside `education` when your final result is released.
- Add new certificates inside `certifications`.

## 2. Edit Projects or Technical Report PDFs
Open `src/data/projects.ts`:
- Each project contains `title`, `summary`, `specs`, `photos`, `deliverables`, and an optional `report` (`pdfPath`).
- Put new photos in `public/images/<folder>/`.
- Put new technical report PDFs in `public/docs/`.
- Replace your resume by overwriting `public/cv/Amirul-Syamil-Ikram-CV.pdf` using the exact same filename so every button updates automatically.

## 3. Preview Locally (Optional)
Open PowerShell inside `C:\Users\amiru\Documents\Codex\Website-Studio\sites\portofolio` and run:
```powershell
npm.cmd run dev
```
Visit `http://localhost:4321/` in Brave. Press `Ctrl + C` when finished.

## 4. Publish Live to GitHub Pages
1. Open **GitHub Desktop** and select `amirulsyamilikram.github.io`.
2. Enter a short summary message (for example, `Update resume and project report`).
3. Click **Commit to main**, then click **Push origin**.
4. GitHub Actions updates `https://amirulsyamilikram.github.io/` automatically in about one minute.
