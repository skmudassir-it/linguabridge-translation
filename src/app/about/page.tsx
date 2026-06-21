import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCheckCircle, faArrowRight, faGlobeAmericas, faAward, faUsers, faShield } from "@fortawesome/free-solid-svg-icons";

export const metadata: Metadata = {
  title: "About Us — LinguaBridge Translation & Interpretation",
  description: "Learn about LinguaBridge — our mission, team, and commitment to bridging languages and cultures with professional translation and interpretation services.",
};

const values = [
  { icon: faGlobeAmericas, title: "Global Reach", desc: "Serving in 100+ languages with native-speaking linguists across every continent." },
  { icon: faAward, title: "Certified Excellence", desc: "ATA-certified translators, USCIS-compliant, and ISO 17100 quality management." },
  { icon: faUsers, title: "Client-First Approach", desc: "Every project gets a dedicated project manager and subject-matter expert linguist." },
  { icon: faShield, title: "Confidentiality First", desc: "NDA-protected workflows, encrypted file transfer, and secure data handling." },
];

const team = [
  { name: "Elena Vasquez", role: "Founder & CEO", bio: "15 years in the language industry. ATA-certified translator (Spanish-English). Former UN interpreter.", },
  { name: "Dr. Kenji Nakamura", role: "Head of Quality", bio: "PhD in Linguistics. 20+ years managing translation quality for Fortune 500 companies.", },
  { name: "Amara Okafor", role: "Director of Operations", bio: "MBA from INSEAD. Specialist in scaling language service operations globally.", },
];

export default function AboutPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-50 via-blue-50/50 to-teal-50/30 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <Badge className="bg-primary/10 text-primary border-primary/20 mb-4">About LinguaBridge</Badge>
              <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-slate-900 mb-4">
                Bridging Cultures,{" "}
                <span className="bg-gradient-to-r from-[#1a3a6b] to-[#0d9488] bg-clip-text text-transparent">One Word at a Time</span>
              </h1>
              <p className="text-lg text-slate-600 mb-4">
                Founded in 2015, LinguaBridge has grown from a two-person translation team to a global language services company trusted by 5,000+ clients across 40+ industries.
              </p>
              <p className="text-slate-600 mb-6">
                We believe language should never be a barrier — to justice, healthcare, education, or opportunity. Every translation we deliver carries that belief forward.
              </p>
              <Link href="/contact" className="inline-flex">
                <Button className="bg-gradient-to-r from-[#1a3a6b] to-[#0d9488]">
                  Work With Us
                  <FontAwesomeIcon icon={faArrowRight} className="size-4 ml-2" />
                </Button>
              </Link>
            </div>
            <div className="glass-card overflow-hidden">
              <div className="w-full h-72 bg-muted flex items-center justify-center overflow-hidden">
                <img src="/images/hero/about-hero.jpg" alt="LinguaBridge team" className="w-full h-full object-cover" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-slate-900 mb-12">Our Values</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v) => (
              <div key={v.title} className="glass-card p-6 text-center">
                <div className="flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary mx-auto mb-4">
                  <FontAwesomeIcon icon={v.icon} className="size-5" />
                </div>
                <h3 className="font-semibold text-slate-900 mb-2">{v.title}</h3>
                <p className="text-sm text-slate-500">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 bg-gradient-to-br from-slate-50 via-blue-50/50 to-teal-50/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-slate-900 mb-4">Leadership Team</h2>
          <p className="text-center text-slate-500 mb-12 max-w-xl mx-auto">
            Our leadership combines decades of experience in linguistics, business, and global operations.
          </p>
          <div className="grid gap-6 sm:grid-cols-3 max-w-4xl mx-auto">
            {team.map((member) => (
              <div key={member.name} className="glass-card p-6 text-center">
                <div className="flex size-20 items-center justify-center rounded-full bg-gradient-to-br from-[#1a3a6b] to-[#0d9488] text-white text-2xl font-bold mx-auto mb-4">
                  {member.name.split(" ").map(n => n[0]).join("")}
                </div>
                <h3 className="font-semibold text-slate-900">{member.name}</h3>
                <p className="text-sm text-primary font-medium mb-2">{member.role}</p>
                <p className="text-xs text-slate-500">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
