"use client";

import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFileLines, faHeadset, faGlobe, faCertificate, faMicrophone, faFilm, faPrint, faComments, faArrowRight } from "@fortawesome/free-solid-svg-icons";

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

export default function ServicesClient({ services }: { services: any[] }) {
  return (
    <>
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-50 via-blue-50/50 to-teal-50/30 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center max-w-2xl mx-auto">
            <Badge className="bg-primary/10 text-primary border-primary/20 mb-4">Services</Badge>
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-slate-900 mb-4">
              Comprehensive Language Services
            </h1>
            <p className="text-lg text-slate-600">
              From document translation to real-time interpretation, we provide end-to-end language solutions across 100+ languages.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 sm:grid-cols-2">
            {services.map((service: any) => (
              <Card key={service.slug} className="glass-card overflow-hidden group">
                <div className="flex flex-col sm:flex-row">
                  <div className="w-full sm:w-48 h-40 sm:h-auto bg-muted flex-shrink-0 overflow-hidden">
                    <img src={service.image} alt={service.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  </div>
                  <div className="flex-1 p-6">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                        <FontAwesomeIcon icon={iconMap[service.icon]} className="size-4" />
                      </div>
                      <CardTitle className="text-lg">{service.title}</CardTitle>
                    </div>
                    <p className="text-sm text-slate-500 mb-4">{service.description}</p>
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {service.features.slice(0, 3).map((f: string) => (
                        <Badge key={f} variant="secondary" className="text-xs">{f}</Badge>
                      ))}
                      {service.features.length > 3 && (
                        <Badge variant="secondary" className="text-xs">+{service.features.length - 3} more</Badge>
                      )}
                    </div>
                    <Link href={`/services/${service.slug}`} className="inline-flex">
                      <Button variant="outline" size="sm">
                        Learn More
                        <FontAwesomeIcon icon={faArrowRight} className="size-3 ml-1.5" />
                      </Button>
                    </Link>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
