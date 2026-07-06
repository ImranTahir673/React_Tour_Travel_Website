# 🌍 Wanderlust — Responsive Tour & Travel Website

A responsive, static tour and travel website built with **React** and **Vite**. This project demonstrates clean component decomposition, props drilling through a component tree, and responsive CSS styling across all device sizes.

---

## ✨ Features

- 🏖️ **Stunning Hero Section** — Full-screen hero with background image, gradient overlay, animated content, and key statistics.
- 🛎️ **Services Section** — Four service offerings rendered with reusable `ServiceCard` components.
- 🗺️ **Popular Destinations** — Four curated destination cards with images, pricing, ratings, and duration info.
- 💬 **Customer Testimonials** — Three customer review cards in a dark-themed section.
- 📩 **Newsletter CTA** — Email subscription call-to-action section.
- 🔗 **Footer** — Multi-column footer with brand info, navigation links, and social media icons.
- 📱 **Fully Responsive** — Optimized for mobile, tablet, and desktop with a hamburger navigation menu.
- 🎨 **Modern Design** — Premium aesthetic with smooth hover animations, gradient accents, and a professional color palette.

---

## 🧩 Component Architecture (5+ Reusable Components)

| Component | Props | Description |
|---|---|---|
| `Button` | `text`, `variant`, `onClick`, `type` | Reusable button with primary/outline/accent variants |
| `SectionTitle` | `badge`, `title`, `subtitle` | Reusable section heading used across all sections |
| `ServiceCard` | `icon`, `title`, `description` | Card for each service offering |
| `DestinationCard` | `image`, `title`, `location`, `price`, `rating`, `duration`, `description` | Card for each travel destination |
| `TestimonialCard` | `name`, `role`, `initials`, `rating`, `quote` | Card for each customer review |
| `FooterColumn` | `title`, `links` | Reusable footer link column |
| `Navbar` | — | Responsive nav with scroll effects & hamburger menu |
| `Hero` | — | Hero banner using `Button` component |
| `Newsletter` | — | CTA section using `Button` component |

### Props Drilling Flow

```
App (imports data)
├── Navbar
├── Hero → Button
├── Services (services[]) → SectionTitle + ServiceCard
├── Destinations (destinations[]) → SectionTitle + DestinationCard
├── Testimonials (testimonials[]) → SectionTitle + TestimonialCard
├── Newsletter → Button
└── Footer → FooterColumn (links[])
```

---

## 📂 Project Structure

```text
react-travel-website/
├── public/
│   └── images/          # Hero + destination images
├── src/
│   ├── components/
│   │   ├── Button.jsx
│   │   ├── SectionTitle.jsx
│   │   ├── ServiceCard.jsx
│   │   ├── DestinationCard.jsx
│   │   ├── TestimonialCard.jsx
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── Services.jsx
│   │   ├── Destinations.jsx
│   │   ├── Testimonials.jsx
│   │   ├── Newsletter.jsx
│   │   └── Footer.jsx
│   ├── data/
│   │   └── data.js       # All static data
│   ├── App.jsx           # Root component
│   ├── index.css         # Global styles
│   └── main.jsx          # Entry point
├── index.html
├── package.json
└── vite.config.js
```

---

## 🛠️ Tech Stack

- **React 19** — Functional Components
- **Vite 8** — Build tooling & dev server
- **Vanilla CSS** — Custom Properties, Flexbox, Grid, Media Queries, Animations
- **Vercel** — Deployment

---

## 🚀 Quick Start

### Prerequisites
- [Node.js](https://nodejs.org/) (v18+)

### Install & Run

```bash
# Clone the repository
git clone https://github.com/ImranTahir673/React_Tour_Travel_Website.git
cd React_Tour_Travel_Website

# Install dependencies
npm install

# Start development server
npm run dev
```

Open **http://localhost:5173** in your browser.

### Build for Production

```bash
npm run build
```

---

## 🌐 Live Demo

[View Live on Vercel →] (https://react-tour-travel-website-ten.vercel.app/) (#)

---

## 📝 License

This project is open-source and available under the MIT License.
