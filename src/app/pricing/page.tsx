import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCheck, faArrowRight } from "@fortawesome/free-solid-svg-icons";

export const metadata: Metadata = {
  title: "Pricing — LinguaBridge Translation & Interpretation",
  description: "Transparent pricing for translation, interpretation, localization, and language services. Free quotes within 24 hours.",
};

const plans = [
  {
    name: "Starter",
    price: "From $0.12/word",
    desc: "Perfect for occasional translation needs — personal documents, short business communications, and one-off projects.",
    features: ["Document translation", "5 language pairs", "Standard turnaround (48h)", "Email support", "Basic formatting"],
    cta: "Get Started",
    popular: false,
  },
  {
    name: "Professional",
    price: "From $0.10/word",
    desc: "For businesses with regular translation needs — contracts, reports, marketing materials, and certified translations.",
    features: ["All document types", "50+ language pairs", "Priority turnaround (24h)", "Dedicated PM", "Certified & notarized", "Translation memory", "DTP formatting"],
    cta: "Get Free Quote",
    popular: true,
  },
  {
    name: "Enterprise",
    price: "Custom pricing",
    desc: "For organizations with high-volume, multi-language needs — localization programs, interpretation services, and API access.",
    features: ["All services included", "100+ language pairs", "Rush turnaround (4h)", "Dedicated team", "Full certification suite", "API & CMS integration", "24/7 support", "Custom SLAs"],
    cta: "Contact Sales",
    popular: false,
  },
];

const addons = [
  { name: "Rush Delivery", price: "+25%", desc: "Delivery within 24 hours or less for urgent projects." },
  { name: "Notarization", price: "$25/document", desc: "Notary public stamp and signature for official use." },
  { name: "DTP Formatting", price: "$45/hour", desc: "Desktop publishing and layout preservation for translated documents." },
  { name: "Certified Hard Copy", price: "$15/document", desc: "Physical certified copy mailed to your address." },
];

export default function PricingPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-50 via-blue-50/50 to-teal-50/30 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <Badge className="bg-primary/10 text-primary border-primary/20 mb-4">Pricing</Badge>
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-slate-900 mb-4">
              Simple, Transparent Pricing
            </h1>
            <p className="text-lg text-slate-600">
              No hidden fees, no surprise charges. Choose the plan that fits your needs — or contact us for a custom quote.
            </p>
          </div>
        </div>
      </section>

      {/* Plans */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 lg:grid-cols-3 max-w-5xl mx-auto">
            {plans.map((plan) => (
              <Card key={plan.name} className={`glass-card relative ${plan.popular ? "ring-2 ring-primary shadow-lg" : ""}`}>
                {plan.popular && (
                  <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground">
                    Most Popular
                  </Badge>
                )}
                <CardHeader className={plan.popular ? "pt-8" : ""}>
                  <CardTitle>{plan.name}</CardTitle>
                  <div className="text-3xl font-bold bg-gradient-to-r from-[#1a3a6b] to-[#0d9488] bg-clip-text text-transparent">
                    {plan.price}
                  </div>
                  <CardDescription>{plan.desc}</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2.5 mb-6">
                    {plan.features.map((f) => (
                      <li key={f} className="flex items-start gap-2 text-sm text-slate-600">
                        <FontAwesomeIcon icon={faCheck} className="size-3.5 text-[#0d9488] mt-0.5 shrink-0" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <Link href="/contact" className="inline-flex w-full">
                    <Button
                      className={`w-full ${plan.popular ? "bg-gradient-to-r from-[#1a3a6b] to-[#0d9488]" : ""}`}
                      variant={plan.popular ? "default" : "outline"}
                    >
                      {plan.cta}
                      <FontAwesomeIcon icon={faArrowRight} className="size-3.5 ml-1.5" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Add-ons */}
      <section className="py-20 bg-gradient-to-br from-slate-50 via-blue-50/50 to-teal-50/30">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-center text-slate-900 mb-10">Add-On Services</h2>
          <div className="space-y-3">
            {addons.map((addon) => (
              <div key={addon.name} className="glass-card p-4 flex items-center justify-between">
                <div>
                  <div className="font-medium text-slate-900">{addon.name}</div>
                  <div className="text-sm text-slate-500">{addon.desc}</div>
                </div>
                <Badge className="shrink-0 ml-4">{addon.price}</Badge>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
