import type { Metadata } from "next";
import ServicesClient from "./ServicesClient";

export const metadata: Metadata = {
  title: "Services — LinguaBridge Translation & Interpretation",
  description: "Comprehensive language services: document translation, interpretation, localization, certified translation, transcription, voiceover, and subtitling in 100+ languages.",
};

const allServices = [
  {
    title: "Document Translation",
    slug: "document-translation",
    description: "Certified translation of legal, medical, technical, and business documents. Notarization available for official use.",
    icon: "file-lines",
    image: "/images/services/document-translation.jpg",
    features: ["Legal & immigration documents", "Medical & pharmaceutical", "Technical manuals & patents", "Business contracts & reports", "Academic transcripts & diplomas"],
  },
  {
    title: "Interpretation",
    slug: "interpretation",
    description: "Simultaneous and consecutive interpretation for conferences, legal proceedings, medical appointments, and business meetings.",
    icon: "headset",
    image: "/images/services/interpretation.jpg",
    features: ["Simultaneous (conference)", "Consecutive (meetings)", "Court & legal interpretation", "Medical interpretation", "Remote (video/phone)"],
  },
  {
    title: "Localization",
    slug: "localization",
    description: "Website, app, and software localization adapting content culturally and linguistically for global target markets.",
    icon: "globe",
    image: "/images/services/localization.jpg",
    features: ["Website localization", "App & software localization", "Marketing transcreation", "E-learning localization", "Multilingual SEO"],
  },
  {
    title: "Certified Translation",
    slug: "certified-translation",
    description: "USCIS-certified translations for immigration, academic credentials, birth certificates, marriage licenses, and legal documents.",
    icon: "certificate",
    image: "/images/services/certified-translation.jpg",
    features: ["USCIS-certified translations", "Notarized translations", "Birth & marriage certificates", "Academic transcripts", "Adoption documents"],
  },
  {
    title: "Transcription",
    slug: "transcription",
    description: "Accurate audio and video transcription in any language with timestamps, speaker identification, and verbatim or clean-read options.",
    icon: "microphone",
    image: "/images/services/transcription.jpg",
    features: ["Legal depositions & hearings", "Medical dictation", "Academic research interviews", "Corporate meetings", "Podcast & media transcription"],
  },
  {
    title: "Voiceover & Subtitling",
    slug: "voiceover-subtitling",
    description: "Professional voiceover recording and subtitling for videos, e-learning, corporate training, and multimedia content.",
    icon: "film",
    image: "/images/services/voiceover.jpg",
    features: ["Professional voice talent", "Multi-language subtitling", "E-learning narration", "Corporate video voiceover", "Closed captioning"],
  },
  {
    title: "Multilingual DTP",
    slug: "multilingual-dtp",
    description: "Desktop publishing and typesetting for translated documents — maintaining layout, fonts, and design across all languages.",
    icon: "print",
    image: "/images/services/multilingual-dtp.jpg",
    features: ["Brochure & flyer layout", "Manual & guide formatting", "InDesign & Illustrator", "RTL language support", "Print-ready files"],
  },
  {
    title: "Language Consulting",
    slug: "language-consulting",
    description: "Strategic language consulting for businesses entering new markets — cultural adaptation, terminology management, and localization strategy.",
    icon: "comments",
    image: "/images/services/multilingual-dtp.jpg",
    features: ["Market entry strategy", "Terminology management", "Cultural consultation", "Translation memory setup", "Quality assurance programs"],
  },
];

export default function ServicesPage() {
  return <ServicesClient services={allServices} />;
}
