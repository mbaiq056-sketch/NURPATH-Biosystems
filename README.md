# NURPATH BioSystems — Homepage v1.1

A responsive, bilingual (English / Bahasa Indonesia) corporate homepage built with plain HTML, CSS, and JavaScript for GitHub Pages. Includes a dedicated Scientific & Technical Services section with six initial service lines.

## Project structure

```text
nurpath-biosystems-homepage/
├── index.html
├── README.md
└── assets/
    ├── css/
    │   └── style.css
    ├── js/
    │   └── main.js
    └── images/
        ├── favicon.png
        ├── nurpath-logo.png
        └── nurpath-logo.webp
```

## Run locally

Open `index.html` in a modern web browser. The site does not require a build step, package manager, or command line.

## Publish through GitHub web interface

1. Open the GitHub repository where the new NURPATH BioSystems website will live.
2. Choose **Add file → Upload files**.
3. Extract this ZIP on your computer first.
4. Open the extracted `nurpath-biosystems-homepage` folder.
5. Upload the **contents** of that folder (not the outer folder itself). `index.html` must sit in the repository's publishing root. Keep the `assets` folder and its subfolders intact.
6. Add a commit message such as `Build NURPATH BioSystems homepage` and select **Commit changes**.
7. In the repository, open **Settings → Pages**. Under **Build and deployment**, choose **Deploy from a branch**, select the intended branch (commonly `main`) and the `/ (root)` folder, then save.
8. After GitHub Pages publishes the site, open the Pages URL shown in Settings → Pages.

If GitHub Pages is already enabled for this repository, uploading and committing the files in its configured publishing root is sufficient.

## Language behaviour

- English is the initial language.
- The EN / ID buttons switch all translated homepage text, including the full Services section.
- The visitor's selected language is remembered in the browser when local storage is available.
- To change or add translations, edit the `translations` object in `assets/js/main.js`.

## Navigation behaviour in this first release

The header and footer links currently navigate to sections on the homepage so the navigation works while the site is being built. The Publications dropdown links to the five publication-category blocks in the homepage. When the separate pages are developed, their links can be changed to the corresponding HTML files.

## Important notes

- This release intentionally contains the homepage only. It does not create the other six HTML pages yet.
- The text describes NURPATH BioSystems as a company in development. The six service lines are presented as an initial service portfolio in development, not as a claim that all services are already operational. Scope, deliverables, timelines, and availability are to be assessed individually as service operations are established.
- The contact section does not invent an email address or provide a non-functional form. Add the official contact details once they are available.
- The logo is included in both original PNG and optimized WebP formats. The homepage uses the WebP version to reduce page weight.
- Google Fonts are loaded online when available. System-font fallbacks are defined in the CSS.

## Initial service portfolio

The homepage presents six service lines:

1. Bioinformatics & Genomics Analysis (priority service)
2. Biostatistics & Statistical Analysis
3. AI & Machine Learning for Life Sciences
4. Scientific Research Support
5. Scientific Visualization & Publication Support
6. Biotechnology & Bioinformatics Training

The service list is bilingual. Edit the matching `service_*` and `services_*` entries in `assets/js/main.js` to update the English and Indonesian copy. The cards and layout are styled in the single `assets/css/style.css` file.
