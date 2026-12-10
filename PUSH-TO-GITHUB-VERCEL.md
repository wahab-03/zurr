# Push this ZURR project to GitHub and deploy with Vercel

## 1. Extract the ZIP

Open the inner `zurr-restaurant-website` folder. This folder is the project root because it contains `package.json`, `index.html`, `src/`, `public/` and `vercel.json`.

Push the **contents of this folder** to the root of `https://github.com/wahab-03/zurr` (do not commit the ZIP file itself or an extra nested `zurr-restaurant-website/zurr-restaurant-website` folder).

## 2. Run locally once

Open PowerShell in the project root and run:

```powershell
npm install
npm run check
npm run build
```

`npm install` creates `package-lock.json`. Include that file in the GitHub commit so future installs resolve from the same dependency tree.

## 3. Commit and push

```powershell
git add -A
git status
git commit -m "Fix ZURR Vercel Vite deployment"
git push origin main
```

If `git status` shows `node_modules` as tracked files, remove them from Git tracking once (the local files remain on disk):

```powershell
git rm -r --cached node_modules
git add -A
git commit -m "Remove generated dependencies from repository"
git push origin main
```

## 4. Vercel settings

- Repository: `wahab-03/zurr`
- Production branch: `main`
- Root Directory: repository root (`./`), where `package.json` and `vercel.json` are located
- Framework Preset: Vite (or let Vercel detect it)
- Do not add a conflicting Install or Build Command override in the Vercel dashboard. The included `vercel.json` specifies both commands and the `dist` output directory.

After the push, Vercel should start a new deployment automatically. For the first retry, use **Redeploy → Clear cache** if the dashboard offers that option.
