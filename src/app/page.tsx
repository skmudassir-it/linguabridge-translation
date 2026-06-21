import type { Metadata } from "next";
import HomeClient from "./HomeClient";

export const metadata: Metadata = {
  title: "LinguaBridge — Bridging Languages, Connecting Worlds",
  description: "Professional translation and interpretation in 100+ languages. Document translation, localization, simultaneous interpretation, transcription, and voiceover — certified and delivered on time.",
};

const services = [
  {
    title: "Document Translation",
    description: "Certified translation of legal, medical, technical, and business documents with notarization available.",
    icon: "file-lines",
    slug: "document-translation",
    image: "/images/services/document-translation.jpg",
  },
  {
    title: "Interpretation",
    description: "Simultaneous and consecutive interpretation for conferences, meetings, legal proceedings, and medical appointments.",
    icon: "headset",
    slug: "interpretation",
    image: "/images/services/interpretation.jpg",
  },
  {
    title: "Localization",
    description: "Website, app, and software localization adapting content culturally and linguistically for target markets.",
    icon: "globe",
    slug: "localization",
    image: "/images/services/localization.jpg",
  },
  {
    title: "Certified Translation",
    description: "USCIS-certified translations for immigration, academic credentials, birth certificates, and legal documents.",
    icon: "certificate",
    slug: "certified-translation",
    image: "/images/services/certified-translation.jpg",
  },
  {
    title: "Transcription",
    description: "Accurate audio and video transcription in any language with timestamps and speaker identification.",
    icon: "microphone",
    slug: "transcription",
    image: "/images/services/transcription.jpg",
  },
  {
    title: "Voiceover & Subtitling",
    description: "Professional voiceover recording and subtitling for videos, e-learning, and multimedia content.",
    icon: "film",
    slug: "voiceover-subtitling",
    image: "/images/services/voiceover.jpg",
  },
];

const testimonials = [
  { name: "Sarah Chen", role: "Legal Counsel, GlobalCorp", quote: "LinguaBridge handled our multi-language contract translation flawlessly. Certified, accurate, and ahead of schedule every time.", rating: 5 },
  { name: "Dr. James Okonkwo", role: "Medical Director, HealthBridge", quote: "Their medical interpretation services are exceptional. Our patients feel heard and understood across 15+ languages.", rating: 5 },
  { name: "Maria Rodriguez", role: "CEO, TechLatino", quote: "The website localization transformed our Latin American reach. Traffic increased 340% after launch. Highly recommended.", rating: 5 },
  { name: "Ahmed Hassan", role: "Immigration Attorney", quote: "USCIS-certified translations delivered in 24 hours. Not a single rejection. They understand what immigration officers need.", rating: 5 },
  { name: "Yuki Tanaka", role: "E-Learning Director, EduGlobal", quote: "Voiceover and subtitling in 12 languages for our course platform. Professional quality, perfect synchronization.", rating: 5 },
];

const stats = [
  { value: "100+", label: "Languages" },
  { value: "5,000+", label: "Projects Completed" },
  { value: "98%", label: "Client Satisfaction" },
  { value: "24h", label: "Average Turnaround" },
];

export default function HomePage() {
  return <HomeClient services={services} testimonials={testimonials} stats={stats} />;
}
