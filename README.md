# Rohan Krishnagoudar | Premium 3D Portfolio

A high-performance, minimalist portfolio designed with a **Vercel-inspired aesthetic**. Built for the modern web with a focus on AI engineering and 3D visualization.

## 💎 Design Philosophy
- **Vercel Aesthetic**: High-contrast dark theme, pure black backgrounds, and crisp typography.
- **Interactive 3D**: Real-time starfield background and mouse-tracking spotlight effects.
- **Bento Layout**: Structured grid sections for Projects and About.
- **Glassmorphism**: Subtle transparency and background blurs for a premium UI feel.

## 🚀 Tech Stack
- **Core**: React 19 + Vite 6
- **Styling**: Tailwind CSS v4 (Modern CSS-first approach)
- **3D Engine**: Three.js (@react-three/fiber + @react-three/drei)
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **SEO**: React Helmet Async

## 📁 Project Structure

```text
rohan-krishnagoudar/
├── public/                 # Static assets (robots.txt, sitemap.xml)
├── src/
│   ├── assets/             # Images and local files
│   ├── components/
│   │   ├── canvas/         # Three.js components (Stars)
│   │   ├── sections/       # UI Sections (Hero, About, Projects, etc.)
│   │   └── ui/             # Reusable UI primitives
│   ├── constants/          # Site content (projects, skills, links)
│   ├── hoc/                # Higher-Order Components (SectionWrapper)
│   ├── utils/              # Helper functions (animations)
│   ├── App.tsx             # Main application component
│   └── index.css           # Global styles and Tailwind configuration
├── tsconfig.json           # TypeScript configuration
├── vite.config.ts          # Vite & Tailwind configuration
└── package.json            # Dependencies and scripts
```

## ⚙️ How to Run

1. **Clone the repository**:
   ```bash
   git clone <repository-url>
   cd rohan-krishnagoudar
   ```

2. **Install dependencies**:
   ```bash
   npm install --legacy-peer-deps
   ```

3. **Run development server**:
   ```bash
   npm run dev
   ```

4. **Build for production**:
   ```bash
   npm run build
   ```

## 🌍 SEO & Meta Tags

The site is pre-configured with SEO meta tags for **Bengaluru, IN**. Structured data (JSON-LD) is included for `Person` and `CreativeWork` (Projects).

Update `src/App.tsx` and `src/constants/index.ts` to customize content.

---

Built for Rohan Krishnagoudar.
