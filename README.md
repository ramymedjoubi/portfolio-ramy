# Medjoubi Mohamed Ramy - Portfolio 2026

![Portfolio Banner](https://via.placeholder.com/1200x400/0b0c15/ffffff?text=Medjoubi+Mohamed+Ramy+Portfolio)

> **Full stack developer & DevOps engineer**
> Merging full-stack development with DevOps engineering to build high-performance, secure, and scalable digital experiences.

## 🚀 Overview

This is a modern, responsive personal portfolio website built to showcase my professional skills, real-world projects, and education. It features a sleek dark mode design with glassmorphism elements, custom glowing ambient backdrops, smooth transitions, and multi-language support.

## 🛠️ Tech Stack

-   **Core**: [React](https://react.dev/) (v19), [TypeScript](https://www.typescriptlang.org/)
-   **Build Tool**: [Vite](https://vitejs.dev/)
-   **Styling**: [Tailwind CSS](https://tailwindcss.com/) (v4)
-   **Animations**: [Framer Motion](https://www.framer.com/motion/)
-   **Icons**: [Lucide React](https://lucide.dev/)

## ✨ Key Features

-   **🎨 Premium Glassmorphism UI**:
    -   **Custom Ambient Glow**: Project cards feature an elegant, dynamic blurred backdrop generated directly from the project's mockup/screenshot (`blur-xl opacity-25`), matching the dark neon aesthetic.
    -   **Responsive Image Containing**: Integrated `object-contain` structure ensuring web (horizontal) and mobile (vertical) screenshots fit perfectly inside cards without being cropped.
    -   **Bento Grid Layout**: Beautiful layout for the Education & Certifications section.
    -   **Smart Color Tags**: Technology pills are dynamically styled based on the technology family (React/Next/TypeScript = Blue, Node/MySQL/Firebase = Emerald, PHP/Python = Amber, SEO/Marketing = Purple, CSS/Design/Tailwind = Pink).
-   **🌍 Internationalization**: Full translation support for French and English (FR/EN toggle).
-   **📱 Fully Responsive**: Designed from the ground up to support desktop, tablet, and mobile screens.
-   **⚡ High Performance**: Fast compile and reload times powered by Vite and optimized builds.

## 📂 Project Structure

```bash
Portfolio-2026/
├── components/      # React components (Hero, Projects, Skills, Contact, etc.)
├── public/          # Public assets (e.g., CV-Medjoubi-Ramy.pdf, RESUME-Medjoubi-Ramy.pdf)
├── img/             # Project screenshots & images (e.g., cristor.png, proxima.png, efaciliti.png, condor-immo.jpeg)
├── constants.tsx    # Translated content data & constant definitions (FR/EN)
├── types.ts         # TypeScript definitions
├── App.tsx          # Main application layout and state management
├── index.html       # HTML entry point
├── index.css        # Global CSS variables & Tailwind directive imports
└── vite.config.ts   # Vite configuration with Tailwind integration
```

## 🚀 Getting Started

### Prerequisites

-   Node.js (v18 or higher)
-   npm or yarn

### Installation

1.  **Clone the repository**
    ```bash
    git clone https://github.com/ramymedjoubi/portfolio-ramy.git
    cd portfolio-ramy
    ```

2.  **Install dependencies**
    ```bash
    npm install
    ```

3.  **Start the development server**
    ```bash
    npm run dev
    ```

4.  **Open in browser**
    Navigate to `http://localhost:5173` (or the port specified in your terminal).

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
