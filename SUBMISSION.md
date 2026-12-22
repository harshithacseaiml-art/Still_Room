# Stillroom — submission handoff

The application, run instructions and design sketches are ready in this project. Fill in the live site and GitHub URLs after publishing.

## 1. Live store

**Live link:** _Add the deployed URL here after publishing._

### Deploy with Vercel

1. Create an empty GitHub repository and push this project using the steps below.
2. Sign in at [vercel.com](https://vercel.com/) using GitHub, then select **Add New → Project**.
3. Import the `stillroom-store` repository.
4. Confirm the Vite settings: build command `npm run build`, output directory `dist`, and no framework-specific base path.
5. Select **Deploy**. Open the generated URL and test the store; use that URL as the live link.
6. After pushing code changes, Vercel will rebuild and update the live site.

Before submitting, open the live page on a phone and laptop. Test a product, cart, demo checkout, confirmation and the maker's desk.

## 2. GitHub code

**Repository:** _Add the GitHub repository URL here after publishing._

This project folder is not connected to a GitHub repository yet. First create a **new, empty** repository on GitHub named `stillroom-store`. Do not add a README, license or `.gitignore` during repository creation. Then, from PowerShell in this project folder, run:

```powershell
git init
git add .
git commit -m "Build Stillroom storefront"
git branch -M main
git remote add origin https://github.com/YOUR-GITHUB-USERNAME/stillroom-store.git
git push -u origin main
```

Replace `YOUR-GITHUB-USERNAME` with your GitHub username. Git may ask you to authenticate using your configured Git Credential Manager or browser.

For future updates:

```powershell
git add .
git commit -m "Describe your update"
git push
```

The repository includes setup instructions in [README.md](./README.md). Never commit passwords, tokens or real customer/payment information.

## 3. Design file / sketches

Submit [DESIGN.md](./DESIGN.md). It documents the starting concept, visual system, desktop and mobile layout sketches, product-to-checkout screens, maker's desk and accessibility decisions.

## 4. Design and AI note

> **Stillroom** is a home-goods store concept built around small-batch ceramics, useful textiles and everyday rituals. I chose an editorial direction with warm paper tones, deep moss-ink, a restrained clay accent, Playfair Display headlines and practical sans-serif details. Spacious layouts and natural-light product imagery help the objects feel personal rather than like a generic marketplace. I designed the experience mobile-first, then carried the same layout and identity onto larger screens.
>
> I used **GitHub Copilot** to help implement and refine the React/TypeScript storefront. I reviewed the generated code and checked the main shopping flow in the browser. The current product and interior photos are Unsplash-hosted demonstration images; they should be checked and replaced with a consistent, properly licensed image set before a real commercial launch.
>
> With more time, I would create or commission a cohesive product shoot, test usability with more people, add automated end-to-end tests, and connect the owner view and inventory to a secure backend. The payment is deliberately simulated; a real shop would need a secure payment provider and server-side order handling.

Please personalize this note so it describes your own design decisions, what you personally reviewed or tested, and any additional AI tools you actually used. Do not claim testing or image rights that you have not verified.
