# SOLIDRA Design & Construction Website

A responsive React + Vite website for SOLIDRA DESIGN & CONSTRUCTION (PVT) LTD.

## Included
- Official uploaded SOLIDRA logo at `public/solidra-logo.png`
- Home, About, Main Services, Drafting Services, Projects, Packages & Pricing, Service Areas and Contact sections
- Responsive navigation and layouts
- WhatsApp inquiry links and inquiry form
- GitHub Pages deployment workflow

## Run locally
Install Node.js (LTS), then in this project folder run:

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

To create a production build:

```bash
npm run build
```

## Publish using GitHub Pages
1. Create a new GitHub repository (for example `solidra-website`).
2. Upload all files and folders from this project. Make sure `package.json`, `index.html`, `src/`, `public/` and `.github/` are at the repository root.
3. In GitHub, open **Settings → Pages**.
4. Under **Build and deployment**, select **GitHub Actions**.
5. Push to the `main` branch. The included workflow builds and deploys the site automatically.
6. Wait for the workflow in the **Actions** tab to finish. GitHub will show the website URL under Settings → Pages.

If your repository name is not `<username>.github.io`, the Vite config automatically uses the repository name as the base path.

## Before launch
- Replace the illustrative portfolio photos with genuine SOLIDRA project photos when available.
- Add the official Facebook page URL in `src/App.jsx` where the footer placeholder is shown.
- Confirm all business details and service coverage before publishing.
- The inquiry form opens WhatsApp with the entered details. The customer must press **Send** in WhatsApp to submit the inquiry.

## Contact details currently configured
- Phone / WhatsApp: +94 71 890 1991
- Email: solidra.dnc@gmail.com
- Main location: Kegalle, Sri Lanka
