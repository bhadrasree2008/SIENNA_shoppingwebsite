# SIENNA — Static Storefront

A minimal, responsive single-page website for the **SIENNA** makeup brand, built with Vite, React, TypeScript, Tailwind CSS, and `lucide-react`. Ready to host on GitHub Pages with no backend, database, or API keys required.

## Local Setup

1. Install Node.js (version 20 or newer recommended).
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Build the production bundle into `dist/`:
   ```bash
   npm run build
   ```
5. Preview the production build locally:
   ```bash
   npm run preview
   ```

## Editing Content

All editable brand and catalogue data lives in a single file:

- **`src/data/products.ts`**
  - Update `BRAND_INFO.whatsappNumber` (digits only, including country code — e.g. `919876543210`) to point the **Order on WhatsApp** button to your real phone number.
  - Update `BRAND_INFO` email, display phone, studio address, opening hours, and social links.
  - Add, remove, or edit items inside `PRODUCTS` (name, category, shade, swatch hex colour, finish, net weight, price in ₹, description, image filename, and bestseller flag).
- **`public/images/`**
  - Replace any product or banner `.jpg` file with your own photograph using the same filename (recommended 4:3 aspect ratio for product cards, 16:9 for the hero banner), or point the `image` field in `src/data/products.ts` to a new file inside `public/images/`.

## Image Paths & Subfolder Hosting

`vite.config.ts` sets `base: './'`, and image URLs are built through `getAssetUrl()` using `import.meta.env.BASE_URL`. This keeps images, styles, scripts, and the favicon working whether the site is served at a root domain or a GitHub Pages repository subfolder (`https://<username>.github.io/<repo>/`).

## Deploying to GitHub Pages

1. Push this repository to GitHub with `main` as your default branch.
2. In your GitHub repository, open **Settings → Pages**.
3. Under **Build and deployment → Source**, choose **GitHub Actions**.
4. Every push to `main` triggers `.github/workflows/deploy.yml`, which runs `npm install`, builds `dist/`, and publishes it to GitHub Pages automatically.
5. You can also trigger a manual deployment from the **Actions** tab via **workflow_dispatch**.
