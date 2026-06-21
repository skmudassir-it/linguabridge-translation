import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPhone, faEnvelope, faMapMarkerAlt } from "@fortawesome/free-solid-svg-icons";
import { faLinkedin, faFacebook, faXTwitter } from "@fortawesome/free-brands-svg-icons";

const footerLinks = {
  Services: [
    { href: "/services/document-translation", label: "Document Translation" },
    { href: "/services/interpretation", label: "Interpretation" },
    { href: "/services/localization", label: "Localization" },
    { href: "/services/certified-translation", label: "Certified Translation" },
    { href: "/services/transcription", label: "Transcription" },
  ],
  Company: [
    { href: "/about", label: "About Us" },
    { href: "/projects", label: "Projects" },
    { href: "/pricing", label: "Pricing" },
    { href: "/contact", label: "Contact" },
  ],
  Legal: [
    { href: "/privacy", label: "Privacy Policy" },
    { href: "/terms", label: "Terms of Service" },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <img src="/logo.svg" alt="LinguaBridge" className="h-8 w-auto mb-4 brightness-0 invert opacity-90" />
            <p className="text-sm text-slate-400 mb-4">
              Professional translation and interpretation services bridging languages and cultures worldwide. Certified, accurate, and delivered on time.
            </p>
            <div className="flex gap-3">
              <a href="#" className="text-slate-400 hover:text-white transition-colors"><FontAwesomeIcon icon={faLinkedin} className="size-4" /></a>
              <a href="#" className="text-slate-400 hover:text-white transition-colors"><FontAwesomeIcon icon={faFacebook} className="size-4" /></a>
              <a href="#" className="text-slate-400 hover:text-white transition-colors"><FontAwesomeIcon icon={faXTwitter} className="size-4" /></a>
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-white font-semibold text-sm mb-4">{title}</h4>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="text-sm text-slate-400 hover:text-white transition-colors">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-sm text-slate-400">
                <FontAwesomeIcon icon={faPhone} className="size-3.5 mt-0.5 shrink-0" />
                <span>(555) 123-4567</span>
              </li>
              <li className="flex items-start gap-2 text-sm text-slate-400">
                <FontAwesomeIcon icon={faEnvelope} className="size-3.5 mt-0.5 shrink-0" />
                <span>hello@linguabridge.com</span>
              </li>
              <li className="flex items-start gap-2 text-sm text-slate-400">
                <FontAwesomeIcon icon={faMapMarkerAlt} className="size-3.5 mt-0.5 shrink-0" />
                <span>123 Global Way, Suite 200<br />New York, NY 10001</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-slate-800">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-xs text-slate-500">
            &copy; {new Date().getFullYear()} LinguaBridge Translation &amp; Interpretation. All rights reserved.
          </p>
          <p className="text-xs text-slate-600">
            Proudly serving clients in 100+ languages worldwide.
          </p>
        </div>
      </div>
    </footer>
  );
}
