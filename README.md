# AR Sports Islamabad — Premium Sports Store 🏏⚽🏸

A responsive **React + Vite** e-commerce frontend for AR Sports Islamabad
(AR World Sports & Sublimations) — a premium sports equipment and custom
sublimation sports-kits hub in Rawalpindi / Islamabad, established 2018.

> **Branch note:** this is the `redesign/premium` redesign. Brand identity is
> black / white / light grey / deep red `#D62828` — no orange, no lime.
> The previous dark-navy / lime / orange theme was deliberately replaced.

---

## ✨ Features

- 🏠 Home: hero, shop-by-sport categories, cricket showcase, Featured
  Products, Best Sellers, Customer Reviews, Why AR Sports, custom-kit
  banner, WhatsApp ordering strip
- 🏷️ Sports mega-menu (Cricket, Football, Badminton, Tennis, Padel) with
  subcategories and featured products
- 🔍 Product search, category/game filtering and sorting
- 📦 Product listing & detail pages with photo gallery + zoom
- 🎽 Custom jersey designer (name, number, size, colourway, collar, sleeves)
  with a live 2D preview — no fake 3D models
- 🛒 Shopping cart (React state + `localStorage`)
- 📲 WhatsApp ordering with pre-filled message (`wa.me/923185052449` —
  the customer presses **Send**; nothing is sent automatically)
- 💳 Payment methods view (COD, Easypaisa, JazzCash, Faysal Bank, Mashreq)
- 🌙 Dark / Light theme toggle
- 📱 Fully responsive (mobile, tablet, desktop)
- 🔎 SEO: Open Graph / Twitter cards + `SportingGoodsStore` JSON-LD

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Framework | React 18 + Vite 6 |
| Styling | Tailwind CSS v3 |
| Icons | Lucide React |
| Deployment | Vercel (`vercel.json`: install client deps, build client app, deploy `client/dist`) |

## 🚀 Getting Started

```bash
# Clone the repo
git clone https://github.com/m-hammad-dev12/AR-Sports.git
cd AR-Sports

# Install dependencies
npm --prefix client install

# Start development server
npm --prefix client run dev
# → http://localhost:5173
```

## 🏗️ Build for Production

```bash
npm --prefix client run build
# Output: client/dist/
```

## 🔧 Configuration

All business data lives in `client/src/data/`:

- `businessConfig.js` — name, tagline, WhatsApp/phone/email, address,
  opening hours, owners, payment methods, official social links
- `products.js` — the 22-product catalogue (PKR prices), 8 categories.
  Best Sellers come only from the `isBestSeller` flags; Featured Products
  only from `isFeatured`.

Business source files (not deployed) live in `client-info/`.

### Environment variables

**There are none.** This is a frontend-only app with no backend, no
database and no API keys. Nothing needs to be configured via `.env`.

## 📁 Project Structure

```text
AR-Sports/
├── client/                 # Vite + React app
│   ├── public/assets/      # Logo, showroom banner, owner photos
│   ├── src/
│   │   ├── components/     # UI components (incl. ProductCard, ProductImageViewer, JerseyPreview, CustomerReviews, SocialLinks)
│   │   ├── context/        # Cart & Theme context
│   │   ├── data/           # Product catalogue + business config
│   │   └── App.jsx
│   ├── vite.config.js
│   └── package.json
├── client-info/            # Business profile (not deployed)
├── docs/                   # Project documentation
├── vercel.json             # Vercel deployment config
└── .github/workflows/      # GitHub Actions CI/CD
```

## ⚠️ Honest limits (do not "fix" by inventing data)

- **Catalogue:** this repo holds the October codebase — **22 products,
  PKR 950–38,500, 8 categories**. It is *not* the live site's catalogue
  (~176 products, Price on Request). Do not invent products or prices to
  close that gap.
- **Product photos:** hotlinked Unsplash URLs, heavily reused across
  products; only 6 local assets exist (logo, banner, 2 owner photos,
  accounts card). No new photos have been hotlinked or invented.
- **Customer reviews:** none exist on file. The reviews section is an
  honest placeholder — no fake quotes, names or star ratings anywhere.
- **3D viewer removed:** there were no real `.glb` product models; the old
  viewer only rendered procedural box/cylinder shapes. Product detail now
  uses a photo gallery; the jersey designer uses a live 2D preview.
- **Shipping & returns:** entirely blank on file
  (`client-info/shipping-and-returns.md`). No delivery times, charges or
  return rules are stated anywhere on the site.
- **Social links:** only Instagram, TikTok, Threads and X have verified
  profile URLs on file. Facebook & LinkedIn are omitted until the owner
  supplies them — the site never links to generic social homepages.
- **Tennis & Padel entries** in the catalogue are marked in the data as
  samples awaiting confirmation of pricing/availability with the store.

## ☁️ Deploying to Vercel

Import the repo at [vercel.com/new](https://vercel.com/new) — `vercel.json`
already sets the install command, build command and `client/dist` output
directory. Vercel deploys on every push to `main`.

## ⚠️ Disclaimer

This is a **frontend-only** project. No backend, database or real payment
processing is included. WhatsApp ordering requires the customer to press
**Send** manually.

---

*Built for AR Sports Islamabad — Riaz Hussain Khan & Adnan Wahab*
