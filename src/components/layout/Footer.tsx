import { Link } from "react-router-dom";
import { Sprout, MapPin, Phone, Mail, Linkedin, Twitter, Facebook } from "lucide-react";

const companyLinks = [
  { name: "About Us", href: "/about" },
  { name: "Careers", href: "#" },
  { name: "Press", href: "#" },
  { name: "Sustainability", href: "#" },
];

const supportLinks = [
  { name: "Partner Portal", href: "#" },
  { name: "Parts Catalog", href: "#" },
  { name: "Warranty Info", href: "#" },
  { name: "Contact Sales", href: "/contact" },
];

export function Footer() {
  return (
    <footer className="bg-surface-dark text-card">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/20 text-primary">
                <Sprout className="h-6 w-6" />
              </div>
              <span className="text-xl font-bold">AgriWholesale</span>
            </Link>
            <p className="text-card/70 text-sm leading-relaxed">
              The world's leading wholesale distributor of agricultural machinery, committed to modernizing farms globally.
            </p>
            <div className="flex gap-3 pt-2">
              <a href="#" className="p-2 rounded-full bg-card/10 hover:bg-primary/20 hover:text-primary transition-colors">
                <Linkedin className="h-4 w-4" />
              </a>
              <a href="#" className="p-2 rounded-full bg-card/10 hover:bg-primary/20 hover:text-primary transition-colors">
                <Twitter className="h-4 w-4" />
              </a>
              <a href="#" className="p-2 rounded-full bg-card/10 hover:bg-primary/20 hover:text-primary transition-colors">
                <Facebook className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Company Links */}
          <div>
            <h3 className="font-semibold mb-4">Company</h3>
            <ul className="space-y-3">
              {companyLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="text-card/70 hover:text-primary text-sm transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support Links */}
          <div>
            <h3 className="font-semibold mb-4">Support</h3>
            <ul className="space-y-3">
              {supportLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="text-card/70 hover:text-primary text-sm transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-semibold mb-4">Contact</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <MapPin className="h-4 w-4 text-primary mt-1 shrink-0" />
                <span className="text-card/70 text-sm">
                  1200 Harvest Way,<br />AgriDistrict, TX 75000
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-primary shrink-0" />
                <span className="text-card/70 text-sm">+1 (800) 555-0199</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-primary shrink-0" />
                <span className="text-card/70 text-sm">sales@agriwholesale.co</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-card/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-card/50 text-sm">
            © 2024 AgriWholesale Inc. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link to="#" className="text-card/50 hover:text-card text-sm transition-colors">
              Privacy Policy
            </Link>
            <Link to="#" className="text-card/50 hover:text-card text-sm transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
