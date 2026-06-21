"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPhone, faEnvelope, faMapMarkerAlt, faClock, faPaperPlane, faCheckCircle } from "@fortawesome/free-solid-svg-icons";

const serviceTypes = [
  "Document Translation",
  "Interpretation",
  "Localization",
  "Certified Translation",
  "Transcription",
  "Voiceover & Subtitling",
  "Multilingual DTP",
  "Language Consulting",
  "Other",
];

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [service, setService] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    const form = e.target as HTMLFormElement;
    const data = Object.fromEntries(new FormData(form));
    try {
      const res = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, service }),
      });
      if (res.ok) setSubmitted(true);
    } catch {}
    setSending(false);
  };

  if (submitted) {
    return (
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-lg px-4 text-center">
          <div className="flex size-16 items-center justify-center rounded-full bg-[#0d9488]/10 mx-auto mb-6">
            <FontAwesomeIcon icon={faCheckCircle} className="size-8 text-[#0d9488]" />
          </div>
          <h1 className="text-3xl font-bold text-slate-900 mb-3">Thank You!</h1>
          <p className="text-slate-600 mb-6">
            Your request has been received. Our team will review your project and respond with a free quote within 24 hours.
          </p>
          <Link href="/" className="inline-flex">
            <Button variant="outline">Back to Home</Button>
          </Link>
        </div>
      </section>
    );
  }

  return (
    <>
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-50 via-blue-50/50 to-teal-50/30 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <Badge className="bg-primary/10 text-primary border-primary/20 mb-4">Get In Touch</Badge>
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-slate-900 mb-4">Request a Free Quote</h1>
            <p className="text-lg text-slate-600">
              Tell us about your project and we'll respond within 24 hours with a detailed proposal — no obligation.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-10 max-w-5xl mx-auto">
            {/* Form */}
            <div className="lg:col-span-2">
              <Card className="glass-card p-6 sm:p-8">
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium text-slate-700 mb-1.5 block">Full Name *</label>
                      <Input name="name" required placeholder="John Smith" />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-slate-700 mb-1.5 block">Email *</label>
                      <Input name="email" type="email" required placeholder="john@company.com" />
                    </div>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium text-slate-700 mb-1.5 block">Company</label>
                      <Input name="company" placeholder="Your Company" />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-slate-700 mb-1.5 block">Phone</label>
                      <Input name="phone" type="tel" placeholder="(555) 000-0000" />
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-slate-700 mb-1.5 block">Service Needed *</label>
                    <Select value={service} onValueChange={(v: string | null) => setService(v ?? "")}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a service" />
                      </SelectTrigger>
                      <SelectContent>
                        {serviceTypes.map((s) => (
                          <SelectItem key={s} value={s}>{s}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-slate-700 mb-1.5 block">Project Details *</label>
                    <Textarea
                      name="details"
                      required
                      placeholder="Tell us about your project — language pair, word count, deadline, and any special requirements..."
                      rows={5}
                    />
                  </div>
                  <Button
                    type="submit"
                    disabled={sending}
                    className="w-full bg-gradient-to-r from-[#1a3a6b] to-[#0d9488]"
                  >
                    {sending ? "Sending..." : "Send Request"}
                    <FontAwesomeIcon icon={faPaperPlane} className="size-4 ml-2" />
                  </Button>
                </form>
              </Card>
            </div>

            {/* Contact Info */}
            <div className="space-y-6">
              <Card className="glass-card p-6">
                <h3 className="font-semibold text-slate-900 mb-4">Contact Information</h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <FontAwesomeIcon icon={faPhone} className="size-4 text-primary mt-0.5" />
                    <div>
                      <div className="text-sm font-medium text-slate-700">Phone</div>
                      <div className="text-sm text-slate-500">(555) 123-4567</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <FontAwesomeIcon icon={faEnvelope} className="size-4 text-primary mt-0.5" />
                    <div>
                      <div className="text-sm font-medium text-slate-700">Email</div>
                      <div className="text-sm text-slate-500">hello@linguabridge.com</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <FontAwesomeIcon icon={faMapMarkerAlt} className="size-4 text-primary mt-0.5" />
                    <div>
                      <div className="text-sm font-medium text-slate-700">Office</div>
                      <div className="text-sm text-slate-500">123 Global Way, Suite 200<br />New York, NY 10001</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <FontAwesomeIcon icon={faClock} className="size-4 text-primary mt-0.5" />
                    <div>
                      <div className="text-sm font-medium text-slate-700">Hours</div>
                      <div className="text-sm text-slate-500">Mon–Fri: 8am–8pm EST<br />24/7 for urgent requests</div>
                    </div>
                  </div>
                </div>
              </Card>

              <Card className="glass-card p-6 bg-gradient-to-br from-[#1a3a6b] to-[#0d9488] text-white">
                <h3 className="font-semibold mb-2">Why Request a Quote?</h3>
                <ul className="space-y-2 text-sm text-white/80">
                  <li>✓ Free, no-obligation estimate</li>
                  <li>✓ Response within 24 hours</li>
                  <li>✓ Dedicated project manager</li>
                  <li>✓ Custom solution for your needs</li>
                  <li>✓ Transparent pricing breakdown</li>
                </ul>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
