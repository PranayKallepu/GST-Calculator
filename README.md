# GST Calculator

A fast, responsive, and modern GST Calculator web application built with **Next.js 15 (App Router)**, **TypeScript**, and **Tailwind CSS**. Designed as a premium SaaS landing page, it features both standard and reverse GST calculators, validation, copy-to-clipboard functionality, and SEO integration.

Live URL: <https://gst-calculator-rho-nine.vercel.app/>

![alt text](image.png)

## Folder Structure

```
GST-Calculator/
├── app/
│   ├── globals.css         # Global styling and tailwind base
│   ├── layout.tsx          # Root layout and metadata configuration
│   └── page.tsx            # Main landing page markup
├── components/
│   ├── Header.tsx          # Sticky navigation bar with Digital Heroes button
│   ├── Footer.tsx          # Professional footer with developer profile
│   └── GSTCalculator.tsx   # Calculator UI & core business logic
├── package.json            # Node dependencies
├── tsconfig.json           # TypeScript configuration
├── next.config.mjs         # Next.js compiler preferences
├── tailwind.config.ts      # Tailwind CSS theme extension
└── postcss.config.mjs      # PostCSS options
```

---

## Installation & Local Development

Follow these steps to run the project locally on your machine:

1. **Clone the repository:**

   ```bash
   git clone <your-repository-url>
   cd GST-Calculator
   ```

2. **Install all dependencies:**

   ```bash
   npm install
   ```

3. **Start the local development server:**

   ```bash
   npm run dev
   ```

4. **Open the browser:**
   Navigate to [http://localhost:3000](http://localhost:3000) to see the application.

---

## GitHub Push Commands

To push this project to your GitHub repository, run the following commands:

```bash
# Initialize git repository
git init

# Add all files to staging area
git add .

# Commit changes
git commit -m "feat: Initial commit - complete GST calculator application"

# Rename branch to main
git branch -M main

# Add remote repository URL
git remote add origin https://github.com/pranaykallepu/GST-Calculator.git

# Push changes to GitHub
git push -u origin main
```

---

## Vercel Deployment Steps

Deploying your Next.js application to Vercel is simple and free:

### Option 1: Via Vercel Git Integration (Recommended)

1. Go to [Vercel](https://vercel.com) and log in.
2. Click **Add New** > **Project**.
3. Import your GitHub repository (`GST-Calculator`).
4. Select default framework settings (Next.js is auto-detected).
5. Click **Deploy**. Vercel will automatically build and deploy the app. Every push to `main` will trigger a new deployment.

### Option 2: Via Vercel CLI

1. Install the Vercel CLI globally:

   ```bash
   npm install -g vercel
   ```

2. Authenticate and deploy by running:

   ```bash
   vercel
   ```

3. Follow the on-screen prompts. Once configured, run the following to deploy to production:

   ```bash
   vercel --prod
   ```

---

## Technical Specifications

* **Framework:** Next.js 15 (App Router)
* **Language:** TypeScript
* **Styling:** Tailwind CSS (Custom HSL scheme)
* **Icons:** Lucide React
* **Hosting:** Vercel (Client-side optimized, zero backend overhead)
