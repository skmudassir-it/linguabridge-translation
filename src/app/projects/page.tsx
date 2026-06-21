import type { Metadata } from "next";
import ProjectsClient from "./ProjectsClient";

export const metadata: Metadata = {
  title: "Projects — LinguaBridge Translation & Interpretation",
  description: "Explore our portfolio of translation, interpretation, and localization projects across legal, medical, corporate, and government sectors.",
};

const projects = [
  {
    title: "Global Legal Summit 2025",
    category: "Interpretation",
    description: "Provided simultaneous interpretation in 8 languages for a 3-day international legal conference with 1,200 attendees.",
    image: "/images/projects/project-1.jpg",
    highlights: ["8 languages", "1,200 attendees", "3-day event", "12 interpreters"],
  },
  {
    title: "USCIS Immigration Document Translation",
    category: "Certified Translation",
    description: "Translated and certified 2,500+ immigration document packages for a major law firm over 6 months.",
    image: "/images/projects/project-2.jpg",
    highlights: ["2,500+ packages", "15 languages", "100% acceptance rate", "24-hour turnaround"],
  },
  {
    title: "Multi-Hospital Medical Interpretation",
    category: "Interpretation",
    description: "Ongoing medical interpretation services for a network of 8 hospitals, covering 20+ languages across all departments.",
    image: "/images/projects/project-3.jpg",
    highlights: ["8 hospitals", "20+ languages", "24/7 availability", "HIPAA compliant"],
  },
  {
    title: "Fortune 500 Corporate Training Localization",
    category: "Localization",
    description: "Localized a global leadership training program into 12 languages, including e-learning modules and facilitator guides.",
    image: "/images/projects/project-4.jpg",
    highlights: ["12 languages", "200+ modules", "Cultural adaptation", "LMS integration"],
  },
  {
    title: "E-Commerce Platform Localization",
    category: "Localization",
    description: "Full website and checkout flow localization for a major retailer expanding into 6 new markets across Asia and Europe.",
    image: "/images/projects/project-5.jpg",
    highlights: ["6 markets", "340% traffic increase", "RTL support", "SEO optimized"],
  },
  {
    title: "Government Agency Contract",
    category: "Certified Translation",
    description: "Multi-year contract providing certified document translation and live interpretation for a federal government agency.",
    image: "/images/projects/project-6.jpg",
    highlights: ["Security cleared", "50+ languages", "99.8% accuracy", "Turnkey service"],
  },
];

export default function ProjectsPage() {
  return <ProjectsClient projects={projects} />;
}
