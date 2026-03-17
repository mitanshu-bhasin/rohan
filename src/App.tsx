import { Suspense, lazy } from "react";
import { Github, Linkedin, Twitter } from "lucide-react";
import { Helmet } from "react-helmet-async";
import Navbar from "./components/sections/Navbar";
import Hero from "./components/sections/Hero";

// Lazy load sections for performance
const About = lazy(() => import("./components/sections/About"));
const Experience = lazy(() => import("./components/sections/Experience"));
const Projects = lazy(() => import("./components/sections/Projects"));
const Certifications = lazy(() => import("./components/sections/Certifications"));
const Contact = lazy(() => import("./components/sections/Contact"));
const TechMarquee = lazy(() => import("./components/sections/TechMarquee"));

const App = () => {
  return (
    <div className="relative z-0 bg-primary">
      <Helmet>
        <title>Rohan Krishnagoudar | Modern Web & AI Engineer</title>
        <meta name="description" content="Portfolio of Rohan Krishnagoudar, a Modern Web & AI Engineer specializing in React, Three.js, and AI solutions." />
        <meta name="keywords" content="Rohan Krishnagoudar, Web Developer, AI Engineer, Three.js, React, Portfolio, Bengaluru" />
        <link rel="canonical" href="https://rohan.explyra.me/" />
        
        {/* Open Graph */}
        <meta property="og:title" content="Rohan Krishnagoudar | Modern Web & AI Engineer" />
        <meta property="og:description" content="Portfolio of Rohan Krishnagoudar, a Modern Web & AI Engineer specializing in React, Three.js, and AI solutions." />
        <meta property="og:url" content="https://rohan.explyra.me/" />
        <meta property="og:type" content="website" />
        
        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Rohan Krishnagoudar | Modern Web & AI Engineer" />
        <meta name="twitter:description" content="Portfolio of Rohan Krishnagoudar, a Modern Web & AI Engineer specializing in React, Three.js, and AI solutions." />
        
        {/* GEO */}
        <meta name="geo.region" content="IN-KA" />
        <meta name="geo.placename" content="Bengaluru" />
        <meta name="geo.position" content="12.9716;77.5946" />
        <meta name="ICBM" content="12.9716, 77.5946" />

        {/* JSON-LD Schema */}
        <script type="application/ld+json">
          {`
            {
              "@context": "https://schema.org",
              "@type": "Person",
              "name": "Rohan Krishnagoudar",
              "jobTitle": "Web & AI Engineer",
              "url": "https://rohan.explyra.me/",
              "worksFor": {
                "@type": "Organization",
                "name": "Explyra"
              },
              "sameAs": [
                "https://github.com/rohankrishnagoudar"
              ]
            }
          `}
        </script>
        {/* CreativeWork Schema for Projects */}
        <script type="application/ld+json">
          {`
            {
              "@context": "https://schema.org",
              "@type": "ItemList",
              "itemListElement": [
                {
                  "@type": "ListItem",
                  "position": 1,
                  "item": {
                    "@type": "CreativeWork",
                    "name": "AI Portfolio",
                    "description": "A high-performance, SEO-optimized 3D portfolio website built with React and Three.js.",
                    "creator": { "@type": "Person", "name": "Rohan Krishnagoudar" }
                  }
                },
                {
                  "@type": "ListItem",
                  "position": 2,
                  "item": {
                    "@type": "CreativeWork",
                    "name": "Explyra Dashboard",
                    "description": "Enterprise-grade dashboard for managing AI workflows and data visualization.",
                    "creator": { "@type": "Person", "name": "Rohan Krishnagoudar" }
                  }
                }
              ]
            }
          `}
        </script>
      </Helmet>

      <Navbar />
      <Hero />
      
      <Suspense fallback={<div className="h-screen flex items-center justify-center text-white font-bold bg-primary">Loading Terminal...</div>}>
        <TechMarquee />
        <About />
        <Experience />
        <Projects />
        <Certifications />
        <Contact />
      </Suspense>

      <footer className="py-12 border-t border-white/5 bg-black">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex flex-col items-center md:items-start">
            <p className="text-white font-bold text-xl tracking-tighter">Rohan Krishnagoudar</p>
            <p className="text-secondary text-sm mt-1 uppercase tracking-widest font-medium">Modern Web & AI Engineer</p>
          </div>
          
          <div className="flex gap-6">
            <a href="https://github.com/" target="_blank" rel="noopener noreferrer" className="text-secondary hover:text-white transition-colors">
              <Github className="w-5 h-5" />
            </a>
            <a href="https://linkedin.com/" target="_blank" rel="noopener noreferrer" className="text-secondary hover:text-white transition-colors">
              <Linkedin className="w-5 h-5" />
            </a>
            <a href="https://twitter.com/" target="_blank" rel="noopener noreferrer" className="text-secondary hover:text-white transition-colors">
              <Twitter className="w-5 h-5" />
            </a>
          </div>

          <div className="text-center md:text-right">
            <p className="text-secondary text-sm">&copy; {new Date().getFullYear()} All rights reserved.</p>
            <p className="text-white/20 text-[10px] mt-1 uppercase tracking-[0.2em]">Built for the future</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
