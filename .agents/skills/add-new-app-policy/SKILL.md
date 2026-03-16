---
name: add-new-app-policy
description: Instrucciones y contexto para añadir una nueva app y su política de privacidad a este repositorio.
---

# Add New App Privacy Policy

This skill provides the necessary context and steps for adding a new mobile app to the privacy-policy GitHub Pages repository.

## Context
This repository hosts privacy policies for multiple iOS apps. It is a static site where each app has its own directory containing a language selector (`index.html`) and localized privacy policies inside a `privacy/` subdirectory.

## Process for Adding a New App

When asked to add a privacy policy for a new app, follow these steps exactly:

1. **Duplicate an Existing App Folder**
   Copy the existing `cyber-rush/` folder (or any existing app folder) and rename it to the new app's slug (lowercase, hyphenated). For example, `new-app/`.

2. **Update the App `index.html`**
   Edit `new-app/index.html`:
   - Update `<title>` and `<h1>` with the new app name.
   - Update `<meta name="description">` and any summary statements.
   - Update all `hreflang` URLs by replacing the old folder name (e.g., `cyber-rush`) with the new slug (e.g., `new-app`).
   - Update the `<link rel="canonical">` URL.

3. **Update Localized Privacy Policies**
   Edit each file in `new-app/privacy/` (e.g., `en.html`, `es.html`, `it.html`, etc.):
   - Search and replace the old app name with the new app name throughout the content.
   - Update policy content as requested by the user, if there are specific requirements.
   - Update all `hreflang` and `canonical` URLs by replacing the old folder name with the new slug.
   - If a new contact email is provided, search for the old email (e.g., `charmander35@icloud.com`) and replace it.
   - Be sure to update the Effective Date if needed.

4. **Update the Main Hub `index.html`**
   Edit the main `index.html` at the repository root:
   - Add a new card for the app inside the `<div class="app-grid">`.
   Example:
   ```html
   <a href="./new-app/" class="app-card">
     <span class="app-name">New App Name</span>
     <span class="app-meta">App Description &middot; iOS</span>
   </a>
   ```

5. **Commit and Push Changes**
   Once all files are updated, commit and push to the `main` branch. GitHub Pages will deploy the updates automatically in about 1 minute.
