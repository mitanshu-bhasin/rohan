import {
  ai_dashboard_preview,
  web3d_preview,
  coding_env_preview,
} from "../assets";

export const navLinks = [
  {
    id: "about",
    title: "About",
  },
  {
    id: "experience",
    title: "Experience",
  },
  {
    id: "work",
    title: "Projects",
  },
  {
    id: "contact",
    title: "Contact",
  },
];

const services = [
  {
    title: "AI Architect",
    icon: "brain",
  },
  {
    title: "3D Specialist",
    icon: "box",
  },
  {
    title: "System Engineer",
    icon: "cpu",
  },
  {
    title: "Creative Technologist",
    icon: "layers",
  },
];

const technologies = [
  { name: "React", icon: "react" },
  { name: "Three.js", icon: "three" },
  { name: "TypeScript", icon: "ts" },
  { name: "Node.js", icon: "node" },
  { name: "Tailwind", icon: "tailwind" },
  { name: "Next.js", icon: "next" },
  { name: "Python", icon: "python" },
  { name: "PyTorch", icon: "pytorch" },
  { name: "Docker", icon: "docker" },
  { name: "AWS", icon: "aws" },
  { name: "Framer Motion", icon: "framer" },
  { name: "GLSL", icon: "shader" },
];

const experiences = [
  {
    title: "Senior AI Engineer",
    company_name: "Neural Nexus Systems",
    icon: "brain",
    iconBg: "#111",
    date: "Jan 2024 - Present",
    points: [
      "Architecting distributed AI inference layers using React and Node.js.",
      "Optimizing 3D visualization of neural networks with WebGL and Three.js.",
      "Leading the migration to a Vercel-native edge computing infrastructure.",
      "Implementing low-latency RAG pipelines for real-time data synthesis.",
    ],
  },
  {
    title: "Full Stack Developer",
    company_name: "Explyra&trade;",
    icon: "code",
    iconBg: "#111",
    date: "June 2022 - Dec 2023",
    points: [
      "Developed high-performance web applications using the T3 stack.",
      "Integrated complex 3D scenes into user dashboards for data visualization.",
      "Streamlined deployment workflows, reducing CI/CD time by 40%.",
      "Collaborating with UI/UX designers to implement premium glassmorphic interfaces.",
    ],
  },
];

const projects = [
  {
    name: "Sentient Interface",
    description:
      "A neural-link dashboard visualizing real-time AI thought patterns in a 3D glass environment.",
    tags: [
      { name: "react", color: "text-blue-400" },
      { name: "threejs", color: "text-gray-400" },
      { name: "tailwind", color: "text-cyan-400" },
    ],
    image: ai_dashboard_preview,
    source_code_link: "https://github.com/",
    live_link: "https://explyra.me/",
  },
  {
    name: "Ethereal 3D Cloud",
    description:
      "A serverless 3D asset management platform with real-time collaborative editing features.",
    tags: [
      { name: "nextjs", color: "text-white" },
      { name: "framer-motion", color: "text-pink-400" },
      { name: "aws", color: "text-orange-400" },
    ],
    image: web3d_preview,
    source_code_link: "https://github.com/",
    live_link: "https://explyra.me/",
  },
  {
    name: "Neural Terminal",
    description:
      "An IDE-integrated AI assistant that predicts complex code architectures using local LLMs.",
    tags: [
      { name: "typescript", color: "text-blue-500" },
      { name: "pytorch", color: "text-red-400" },
      { name: "nodejs", color: "text-green-400" },
    ],
    image: coding_env_preview,
    source_code_link: "https://github.com/",
    live_link: "https://explyra.me/",
  },
];

const certifications = [
  {
    name: "Advanced AI Specialization",
    issuer: "Stanford / DeepLearning.AI",
    date: "Dec 2024",
    link: "#",
  },
  {
    name: "Three.js Journey Professional",
    issuer: "Bruno Simon",
    date: "Aug 2024",
    link: "#",
  },
];

export { services, technologies, experiences, projects, certifications };
