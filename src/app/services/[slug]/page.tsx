import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFileLines, faHeadset, faGlobe, faCertificate, faMicrophone, faFilm, faPrint, faComments, faCheckCircle, faArrowRight } from "@fortawesome/free-solid-svg-icons";

const iconMap: Record<string, any> = {
  "file-lines": faFileLines,
  headset: faHeadset,
  globe: faGlobe,
  certificate: faCertificate,
  microphone: faMicrophone,
  film: faFilm,
  print: faPrint,
  comments: faComments,
};

const services: Record<string, any> = {
  "document-translation": {
    title: "Document Translation",
    description: "Professional, certified translation of legal, medical, technical, and business documents. We handle everything from one-page certificates to multi-volume technical manuals with precision and confidentiality.",
    icon: "file-lines",
    image: "/images/services/document-translation.jpg",
    features: ["Legal & immigration documents", "Medical & pharmaceutical", "Technical manuals & patents", "Business contracts & reports", "Academic transcripts & diplomas", "Financial statements"],
    process: ["Upload or share your documents", "We assign a subject-matter expert translator", "Translation + review by a second linguist", "Formatting & quality assurance check", "Delivery in your preferred format"],
    faqs: [
      { q: "How long does document translation take?", a: "Most documents under 5,000 words are delivered within 48 hours. Rush service (24 hours) is available for urgent needs. Large projects receive a custom timeline during quoting." },
      { q: "Do you provide certified translations for USCIS?", a: "Yes. Our certified translations include a signed Certificate of Accuracy and are fully compliant with USCIS requirements for immigration applications." },
      { q: "What file formats do you accept?", a: "We accept PDF, Word, Excel, PowerPoint, InDesign, scanned images, and virtually any digital format. We return translations in the original format with matching layout." },
      { q: "Is my document content confidential?", a: "Absolutely. All projects are covered by NDA. Our translators work in a secure, encrypted environment. Documents are never shared outside the assigned team." },
    ],
  },
  "interpretation": {
    title: "Interpretation Services",
    description: "Seamless simultaneous and consecutive interpretation for conferences, legal proceedings, medical consultations, and business meetings — on-site, remote, or hybrid.",
    icon: "headset",
    image: "/images/services/interpretation.jpg",
    features: ["Simultaneous (conference)", "Consecutive (meetings)", "Court & legal interpretation", "Medical interpretation", "Remote (video/phone)", "On-site equipment rental"],
    process: ["Consultation to understand your event needs", "Match you with certified interpreters", "Equipment setup (booths, headsets) if on-site", "Pre-event briefing with your team", "Live interpretation + post-event summary"],
    faqs: [
      { q: "What's the difference between simultaneous and consecutive?", a: "Simultaneous interpreters translate in real-time while the speaker talks (ideal for conferences). Consecutive interpreters wait for the speaker to pause before translating (better for one-on-one meetings)." },
      { q: "Do you provide interpretation equipment?", a: "Yes. We provide soundproof booths, headsets, microphones, and receivers for on-site simultaneous interpretation. Remote platforms are fully managed by us." },
      { q: "How many interpreters do I need?", a: "For simultaneous interpretation longer than 2 hours, we recommend two interpreters per language pair who alternate every 20-30 minutes to maintain accuracy." },
    ],
  },
  "localization": {
    title: "Localization Services",
    description: "Transform your digital presence for global audiences. We localize websites, apps, software, and marketing content — not just translating words, but adapting culturally for each market.",
    icon: "globe",
    image: "/images/services/localization.jpg",
    features: ["Website localization", "App & software localization", "Marketing transcreation", "E-learning localization", "Multilingual SEO", "Cultural adaptation"],
    process: ["Content audit & internationalization review", "Cultural adaptation plan per target market", "Translation by native in-market linguists", "In-context review & linguistic QA", "Launch support & post-launch optimization"],
    faqs: [
      { q: "What's the difference between translation and localization?", a: "Translation converts text from one language to another. Localization adapts the entire user experience — adjusting date formats, currencies, imagery, colors, and cultural references for the target market." },
      { q: "Can you localize our app for Right-to-Left languages?", a: "Yes. We specialize in RTL localization (Arabic, Hebrew, Urdu, Persian) including UI mirroring, font selection, and bidirectional text handling." },
    ],
  },
  "certified-translation": {
    title: "Certified Translation",
    description: "USCIS-certified translations with notarization available. Birth certificates, marriage licenses, academic transcripts, adoption documents — accepted by government agencies worldwide.",
    icon: "certificate",
    image: "/images/services/certified-translation.jpg",
    features: ["USCIS-certified translations", "Notarized translations", "Birth & marriage certificates", "Academic transcripts", "Adoption documents", "Court & legal documents"],
    process: ["Upload a clear scan of your document", "Translation by certified linguist", "Certificate of Accuracy attached", "Notarization if required", "Digital + physical copies delivered"],
    faqs: [
      { q: "Will USCIS accept your translations?", a: "Yes. Our translations meet all USCIS requirements: they include a signed Certificate of Accuracy stating the translator is competent in both languages, and are formatted to match the original." },
      { q: "What's the difference between certified and notarized?", a: "A certified translation includes a signed statement from the translator. A notarized translation has this signature witnessed and stamped by a notary public. USCIS requires certified; some courts require notarized." },
    ],
  },
  "transcription": {
    title: "Transcription Services",
    description: "Fast, accurate audio and video transcription in any language. Verbatim or clean-read, with timestamps, speaker labels, and strict confidentiality for legal, medical, and corporate use.",
    icon: "microphone",
    image: "/images/services/transcription.jpg",
    features: ["Legal depositions & hearings", "Medical dictation", "Academic research interviews", "Corporate meetings", "Podcast & media transcription", "Multi-speaker identification"],
    process: ["Submit audio/video files securely", "Assign native-speaker transcriptionist", "Transcription with your specifications", "Quality review by second linguist", "Delivery in your preferred format"],
    faqs: [
      { q: "What languages can you transcribe?", a: "We transcribe in 100+ languages. All transcriptionists are native speakers of the target language, ensuring accurate capture of dialects, accents, and technical terminology." },
      { q: "How accurate are your transcriptions?", a: "We guarantee 99%+ accuracy for clear audio. For recordings with background noise, multiple speakers, or heavy accents, accuracy typically ranges from 95-98% with manual review." },
    ],
  },
  "voiceover-subtitling": {
    title: "Voiceover & Subtitling",
    description: "Professional voice talent and precise subtitling for videos, e-learning courses, corporate training, and multimedia. Native speakers deliver natural, engaging performances.",
    icon: "film",
    image: "/images/services/voiceover.jpg",
    features: ["Professional voice talent", "Multi-language subtitling", "E-learning narration", "Corporate video voiceover", "Closed captioning", "Audio synchronization"],
    process: ["Share your video or script", "Cast matching voice talent per language", "Recording in professional studio", "Lip-sync & timing alignment", "Quality review & delivery"],
    faqs: [
      { q: "Can you match the voice to our brand?", a: "Yes. We provide voice samples from multiple native-speaking talent per language, so you can select the tone, age, and style that fits your brand." },
      { q: "What subtitle formats do you deliver?", a: "SRT, VTT, SCC, and embedded formats. We also provide burned-in subtitles directly on your video files if needed." },
    ],
  },
  "multilingual-dtp": {
    title: "Multilingual Desktop Publishing",
    description: "Professional formatting and typesetting of translated documents — ensuring your brochures, manuals, and marketing materials look perfect in every language.",
    icon: "print",
    image: "/images/services/multilingual-dtp.jpg",
    features: ["Brochure & flyer layout", "Manual & guide formatting", "InDesign & Illustrator", "RTL language support", "Print-ready files"],
    process: ["Receive source files and translation", "Analyze layout for text expansion/contraction", "Apply translation with design fidelity", "Review fonts & typography per language", "Deliver print-ready files"],
    faqs: [
      { q: "Why do I need DTP after translation?", a: "Translated text can be 20-30% longer or shorter than the source. DTP ensures your design accommodates this without breaking layouts, especially for languages like German (expansion) or Chinese (contraction)." },
    ],
  },
  "language-consulting": {
    title: "Language Consulting",
    description: "Strategic guidance for businesses entering new markets. Terminology management, localization strategy, cultural adaptation, and quality assurance programs.",
    icon: "comments",
    image: "/images/services/multilingual-dtp.jpg",
    features: ["Market entry strategy", "Terminology management", "Cultural consultation", "Translation memory setup", "Quality assurance programs"],
    process: ["Business needs assessment", "Language & market analysis", "Strategy development", "Tool & process implementation", "Ongoing optimization"],
    faqs: [
      { q: "How does terminology management help?", a: "Consistent terminology across all your translated content builds brand trust and reduces costs by reusing approved translations via translation memory — saving 20-40% on repeat translations." },
    ],
  },
};

export async function generateStaticParams() {
  return Object.keys(services).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = services[slug];
  if (!service) return { title: "Service Not Found" };
  return {
    title: `${service.title} — LinguaBridge`,
    description: service.description,
  };
}

export default async function ServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = services[slug];

  if (!service) {
    return (
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 text-center">
          <h1 className="text-2xl font-bold">Service Not Found</h1>
          <p className="text-slate-500 mt-2">The service you're looking for doesn't exist.</p>
          <Link href="/services" className="inline-flex mt-6">
            <Button>View All Services</Button>
          </Link>
        </div>
      </section>
    );
  }

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-50 via-blue-50/50 to-teal-50/30 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-sm text-slate-500 mb-6">
            <Link href="/" className="hover:text-primary">Home</Link>
            <span>/</span>
            <Link href="/services" className="hover:text-primary">Services</Link>
            <span>/</span>
            <span className="text-slate-900">{service.title}</span>
          </div>
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <div className="flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary mb-4">
                <FontAwesomeIcon icon={iconMap[service.icon]} className="size-5" />
              </div>
              <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 mb-4">{service.title}</h1>
              <p className="text-lg text-slate-600 mb-6">{service.description}</p>
              <div className="flex flex-wrap gap-2 mb-6">
                {service.features.map((f: string) => (
                  <Badge key={f} variant="secondary">{f}</Badge>
                ))}
              </div>
              <Link href="/contact" className="inline-flex">
                <Button className="bg-gradient-to-r from-[#1a3a6b] to-[#0d9488]">
                  Request This Service
                  <FontAwesomeIcon icon={faArrowRight} className="size-4 ml-2" />
                </Button>
              </Link>
            </div>
            <Card className="glass-card overflow-hidden">
              <div className="w-full h-72 bg-muted flex items-center justify-center overflow-hidden">
                <img src={service.image} alt={service.title} className="w-full h-full object-cover" />
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-slate-900 text-center mb-10">Our Process</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {service.process.map((step: string, i: number) => (
              <div key={i} className="glass-card p-5 text-center">
                <div className="flex size-8 items-center justify-center rounded-full bg-primary text-primary-foreground text-sm font-bold mx-auto mb-3">
                  {i + 1}
                </div>
                <p className="text-sm text-slate-600">{step}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      {service.faqs && (
        <section className="py-20 bg-gradient-to-br from-slate-50 via-blue-50/50 to-teal-50/30">
          <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-slate-900 text-center mb-10">Frequently Asked Questions</h2>
            <div className="space-y-3">
              {service.faqs.map((faq: any, i: number) => (
                <details key={i} className="glass-card group p-0 overflow-hidden">
                  <summary className="cursor-pointer list-none p-4 font-medium flex items-center justify-between text-slate-900">
                    {faq.q}
                    <svg className="size-4 transition-transform group-open:rotate-180 shrink-0 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </summary>
                  <p className="px-4 pb-4 text-muted-foreground text-sm">{faq.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Related Services */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-slate-900 text-center mb-10">Related Services</h2>
          <div className="grid gap-4 sm:grid-cols-3">
            {Object.entries(services)
              .filter(([s]) => s !== slug)
              .slice(0, 3)
              .map(([s, svc]) => (
                <Link key={s} href={`/services/${s}`}>
                  <Card className="glass-card p-4 hover:shadow-lg transition-shadow h-full">
                    <div className="flex items-center gap-3">
                      <div className="flex size-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                        <FontAwesomeIcon icon={iconMap[svc.icon]} className="size-3.5" />
                      </div>
                      <div>
                        <div className="font-medium text-sm text-slate-900">{svc.title}</div>
                        <div className="text-xs text-slate-400">Learn more →</div>
                      </div>
                    </div>
                  </Card>
                </Link>
              ))}
          </div>
        </div>
      </section>
    </>
  );
}
