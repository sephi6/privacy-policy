# Privacy Policy Hub

A static [GitHub Pages](https://pages.github.com/) site hosting privacy policies for iOS apps. One repo, multiple apps — add a new folder per app as your portfolio grows.

**Live site:** `https://sephi6.github.io/privacy-policy/`

---

## File Structure

```
/
├── index.html                      ← Hub home (lists all apps)
├── cyber-rush/
│   ├── index.html                  ← Cyber Rush language selector
│   └── privacy/
│       ├── en.html                 ← English
│       ├── it.html                 ← Italiano
│       ├── es.html                 ← Español
│       ├── fr.html                 ← Français
│       ├── de.html                 ← Deutsch
│       ├── zh.html                 ← 中文（简体）
│       └── ja.html                 ← 日本語
├── assets/
│   ├── styles.css                  ← Shared stylesheet (all apps)
│   └── script.js                   ← Language detection banner
├── .gitignore
└── README.md
```

---

## Setup: Publish to GitHub Pages

### Step 1 — Create the repository

1. Go to [github.com/new](https://github.com/new)
2. Name the repository **`privacy-policy`** (must match the folder name in the live URL)
3. Set visibility to **Public** (required for free GitHub Pages)
4. Leave "Initialize this repository with a README" **unchecked** — you already have files
5. Click **Create repository**

### Step 2 — Push the files

Open a terminal in this project directory and run:

```bash
git add .
git commit -m "Initial commit: privacy policy hub"
git push -u origin main
```

> If the remote isn't set yet:
> ```bash
> git remote add origin https://github.com/YOUR_USERNAME/privacy-policy.git
> git branch -M main
> git push -u origin main
> ```

### Step 3 — Enable GitHub Pages

1. Open your repository on GitHub
2. Click the **Settings** tab (top of the repo page)
3. In the left sidebar, scroll down and click **Pages**
4. Under **Build and deployment → Source**, select **Deploy from a branch**
5. Set **Branch** to `main` and folder to `/ (root)`
6. Click **Save**
7. Wait about 1 minute, then refresh the page

GitHub will display a green banner:
> **Your site is live at** `https://sephi6.github.io/privacy-policy/`

---

## Live URLs

Once published, your pages will be at:

| Page | URL |
|------|-----|
| Hub | `https://sephi6.github.io/privacy-policy/` |
| Cyber Rush (language selector) | `https://sephi6.github.io/privacy-policy/cyber-rush/` |
| English | `https://sephi6.github.io/privacy-policy/cyber-rush/privacy/en.html` |
| Italiano | `https://sephi6.github.io/privacy-policy/cyber-rush/privacy/it.html` |
| Español | `https://sephi6.github.io/privacy-policy/cyber-rush/privacy/es.html` |
| Français | `https://sephi6.github.io/privacy-policy/cyber-rush/privacy/fr.html` |
| Deutsch | `https://sephi6.github.io/privacy-policy/cyber-rush/privacy/de.html` |
| 中文（简体） | `https://sephi6.github.io/privacy-policy/cyber-rush/privacy/zh.html` |
| 日本語 | `https://sephi6.github.io/privacy-policy/cyber-rush/privacy/ja.html` |

---

## App Store Connect

In **App Store Connect**, open your app → **App Information** → **Privacy Policy URL**, and paste:

```
https://sephi6.github.io/privacy-policy/cyber-rush/privacy/en.html
```

This links directly to the English policy page. Apple accepts any stable, publicly accessible URL. You can also use the language selector page if you prefer:

```
https://sephi6.github.io/privacy-policy/cyber-rush/
```

---

## Adding a New App

1. **Copy** the `cyber-rush/` folder and rename it to your new app's slug (lowercase, hyphenated), e.g. `sky-jumper/`

2. **Edit** `sky-jumper/index.html`:
   - Update the `<title>` and `<h1>` with the new app name
   - Update the `<meta name="description">` and summary statement
   - Update all `hreflang` URLs (replace `cyber-rush` with `sky-jumper`)
   - Update the `<link rel="canonical">` URL

3. **Edit** each `sky-jumper/privacy/XX.html`:
   - Replace the app name throughout
   - Update policy content as needed
   - Update all `hreflang` and `canonical` URLs (replace `cyber-rush` with `sky-jumper`)

4. **Add a card** to `index.html`:
   ```html
   <a href="./sky-jumper/" class="app-card">
     <span class="app-name">Sky Jumper</span>
     <span class="app-meta">Offline platformer · iOS</span>
   </a>
   ```

5. **Commit and push** — GitHub Pages updates automatically within ~1 minute.

---

## Customization

- **Contact email:** Search for `charmander35@icloud.com` across all files and replace with your actual email address.
- **Effective date:** Search for `2026` or the date string in each language file to update it.
- **App name / description:** Each language file contains the app name in plain text — use find-and-replace.
- **Styles:** All colors and fonts are defined as CSS custom properties at the top of `assets/styles.css` in the `:root` block. Edit there to restyle all pages at once.
