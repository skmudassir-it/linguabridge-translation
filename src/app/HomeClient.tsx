"use client";

import { useRef } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFileLines, faHeadset, faGlobe, faCertificate, faMicrophone, faFilm, faCheckCircle, faArrowRight, faStar, faLanguage, faShield } from "@fortawesome/free-solid-svg-icons";
import Autoplay from "embla-carousel-autoplay";
import { Carousel, CarouselContent, CarouselItem, CarouselPrevious, CarouselNext } from "@/components/ui/carousel";

const iconMap: Record<string, any> = {
  "file-lines": faFileLines,
  headset: faHeadset,
  globe: faGlobe,
  certificate: faCertificate,
  microphone: faMicrophone,
  film: faFilm,
};

export default function HomeClient({ services, testimonials, stats }: any) {
  const autoplay = useRef(Autoplay({ delay: 5000, stopOnInteraction: true }));

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-50 via-blue-50/50 to-teal-50/30 py-20 sm:py-28">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(13,148,136,0.08),transparent_60%),radial-gradient(ellipse_at_bottom_left,rgba(26,58,107,0.06),transparent_60%)]" />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <Badge className="bg-primary/10 text-primary border-primary/20">Serving in 100+ Languages</Badge>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 leading-tight">
                Bridging Languages,{" "}
                <span className="bg-gradient-to-r from-[#1a3a6b] to-[#0d9488] bg-clip-text text-transparent">
                  Connecting Worlds
                </span>
              </h1>
              <p className="text-lg text-slate-600 max-w-lg">
                Professional translation and interpretation services that break down language barriers. Certified, accurate, and delivered on time — every time.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link href="/contact" className="inline-flex">
                  <Button size="lg" className="bg-gradient-to-r from-[#1a3a6b] to-[#0d9488] hover:opacity-90 text-base">
                    Get Free Quote
                    <FontAwesomeIcon icon={faArrowRight} className="size-4 ml-2" />
                  </Button>
                </Link>
                <Link href="/services" className="inline-flex">
                  <Button size="lg" variant="outline" className="text-base">
                    Our Services
                  </Button>
                </Link>
              </div>
            </div>
            <div className="relative">
              <div className="glass-card overflow-hidden">
                <div className="w-full h-80 bg-muted flex items-center justify-center overflow-hidden">
                  <img src="/images/hero/hero-bg.jpg" alt="Professional interpreter at work" className="w-full h-full object-cover" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 bg-white border-y border-slate-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat: any) => (
              <div key={stat.label} className="text-center">
                <div className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-[#1a3a6b] to-[#0d9488] bg-clip-text text-transparent">
                  {stat.value}
                </div>
                <div className="text-sm text-slate-500 mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <Badge className="bg-primary/10 text-primary border-primary/20 mb-4">Our Services</Badge>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 mb-4">
              Comprehensive Language Solutions
            </h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              From document translation to real-time interpretation, we offer end-to-end language services tailored to your needs.
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service: any) => (
              <Link key={service.slug} href={`/services/${service.slug}`} className="group block">
                <Card className="glass-card transition-all duration-300 group-hover:shadow-lg group-hover:-translate-y-1 h-full overflow-hidden">
                  <div className="w-full h-44 bg-muted flex items-center justify-center overflow-hidden">
                    <img src={service.image} alt={service.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  </div>
                  <CardHeader>
                    <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors mb-3">
                      <FontAwesomeIcon icon={iconMap[service.icon]} className="size-4" />
                    </div>
                    <CardTitle className="text-lg">{service.title}</CardTitle>
                    <CardDescription>{service.description}</CardDescription>
                  </CardHeader>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 sm:py-24 bg-gradient-to-br from-slate-50 via-blue-50/50 to-teal-50/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <Badge className="bg-primary/10 text-primary border-primary/20 mb-4">Why LinguaBridge</Badge>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 mb-4">
              Why Clients Choose Us
            </h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              We combine linguistic expertise with industry knowledge to deliver translations that are accurate, culturally appropriate, and legally sound.
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: faLanguage, title: "100+ Languages", desc: "From Spanish to Swahili, Mandarin to Marathi — we cover the world's languages." },
              { icon: faCertificate, title: "Certified & Notarized", desc: "USCIS-certified translations with notarization options for official use." },
              { icon: faShield, title: "Confidential & Secure", desc: "NDA-protected, encrypted workflows. Your documents never leave our secure pipeline." },
              { icon: faCheckCircle, title: "98% Client Satisfaction", desc: "Rated excellent by 5,000+ clients. Quality guaranteed or your money back." },
            ].map((item) => (
              <div key={item.title} className="glass-card p-6 text-center">
                <div className="flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary mx-auto mb-4">
                  <FontAwesomeIcon icon={item.icon} className="size-5" />
                </div>
                <h3 className="font-semibold text-slate-900 mb-2">{item.title}</h3>
                <p className="text-sm text-slate-500">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Carousel */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <Badge className="bg-primary/10 text-primary border-primary/20 mb-4">Testimonials</Badge>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 mb-4">
              Trusted by Clients Worldwide
            </h2>
          </div>
          <Carousel plugins={[autoplay.current]} opts={{ loop: true, align: "start" }}>
            <CarouselContent>
              {testimonials.map((t: any, i: number) => (
                <CarouselItem key={i} className="md:basis-1/2 lg:basis-1/3">
                  <div className="glass-card p-6 h-full">
                    <div className="flex gap-1 mb-3">
                      {Array.from({ length: t.rating }).map((_, j) => (
                        <FontAwesomeIcon key={j} icon={faStar} className="size-3.5 text-[#d4a017]" />
                      ))}
                    </div>
                    <p className="text-slate-600 text-sm mb-4 italic">&ldquo;{t.quote}&rdquo;</p>
                    <div className="font-semibold text-sm text-slate-900">{t.name}</div>
                    <div className="text-xs text-slate-400">{t.role}</div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <div className="flex justify-center gap-2 mt-8">
              <CarouselPrevious className="relative static translate-y-0 left-0" />
              <CarouselNext className="relative static translate-y-0 right-0" />
            </div>
          </Carousel>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 sm:py-24 bg-gradient-to-r from-[#1a3a6b] to-[#0d9488]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Ready to Bridge the Language Gap?
          </h2>
          <p className="text-white/80 max-w-xl mx-auto mb-8">
            Get a free quote within 24 hours. No obligation, no hidden fees — just professional language services you can trust.
          </p>
          <Link href="/contact" className="inline-flex">
            <Button size="lg" variant="secondary" className="text-base bg-white text-[#1a3a6b] hover:bg-white/90">
              Start Your Project
              <FontAwesomeIcon icon={faArrowRight} className="size-4 ml-2" />
            </Button>
          </Link>
        </div>
      </section>
    </>
  );
}
