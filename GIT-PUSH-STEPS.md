# How to Push Portfolio to GitHub (Without "Too Many Files" Error)

## Why you see the error

GitHub and Git Desktop try to upload **every file** in the folder. Your project has:

| Folder | Size | Should upload? |
|--------|------|----------------|
| `node_modules/` | ~87 MB, 4000+ files | **NO** |
| `dist/` | build output | **NO** |
| `src/`, `public/`, config files | ~50 KB, ~35 files | **YES** |

Only upload source code. Others run `npm install` and `npm run build` themselves.

---

## Method 1 — Command line (recommended)

### Step 1: Open terminal in project folder

```powershell
cd "c:\Users\megha\OneDrive\Desktop\MY PROJECTS\PORTFOLIO"
```

### Step 2: Confirm large folders are ignored

```powershell
git status
```

You should **NOT** see `node_modules` or `dist` in the list. If you do, run Step 5 below first.

### Step 3: Stage only project files

```powershell
git add .
git status
```

You should see about **30–40 files** (`.tsx`, `.json`, `.css`, etc.), not thousands.

### Step 4: Commit

```powershell
git commit -m "Add pixel Minecraft portfolio for Meghana Paindla"
```

If it says "nothing to commit", your files are already committed — go to Step 5.

### Step 5: Push to GitHub

```powershell
git push -u origin main
```

Sign in when prompted (GitHub username + Personal Access Token as password).

---

## Method 2 — GitHub Desktop

1. Open **GitHub Desktop** → File → Add Local Repository → select `PORTFOLIO` folder.
2. Before committing, click **"Changes"** tab.
3. **Uncheck** any of these if they appear:
   - `node_modules`
   - `dist`
   - `.vite`
4. You should only see files like `src/`, `package.json`, `README.md`.
5. Summary: `Initial portfolio upload` → **Commit to main**
6. Click **Push origin**

If Desktop shows 4000+ files, close it and fix with Method 1 Step 5 (remove from tracking) first.

---

## Fix: If you already added node_modules by mistake

Run once in the project folder:

```powershell
cd "c:\Users\megha\OneDrive\Desktop\MY PROJECTS\PORTFOLIO"

git rm -r --cached node_modules
git rm -r --cached dist
git add .gitignore
git commit -m "Stop tracking node_modules and dist"
git push origin main
```

`--cached` removes them from Git only — files stay on your PC.

---

## Create GitHub repo (if you don't have one)

1. Go to https://github.com/new
2. Name: `myportfolio` (or any name)
3. **Do not** add README, .gitignore, or license (you already have them)
4. Create repository
5. Connect remote:

```powershell
git remote add origin https://github.com/YOUR_USERNAME/myportfolio.git
git branch -M main
git push -u origin main
```

---

## After push — deploy free website

On GitHub: **Settings → Pages → Source: GitHub Actions** or use [Vercel](https://vercel.com):

- Build command: `npm run build`
- Output folder: `dist`

---

## Quick checklist

- [ ] `.gitignore` includes `node_modules/` and `dist/`
- [ ] `git status` shows &lt; 50 files, not 4000+
- [ ] Committed and pushed only source files
- [ ] Remote: `https://github.com/meghana676/myportfolio.git`
