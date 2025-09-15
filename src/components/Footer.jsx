import * as React from "react";
import { Link } from "react-router-dom";
import {
  Facebook,
  Twitter,
  Linkedin,
  Instagram,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";

const Footer = () => {
  const navigationLinks = [
    { href: "/", label: "Accueil" },
    { href: "/actualites", label: "Actualités" },
    { href: "/opportunites", label: "Opportunités" }, // يدعم FR
    { href: "/contact", label: "Contact" },
  ];

  // ✅ بدلنا العمود لهوية عامة
  const ressourcesLinks = [
    { href: "/faq", label: "FAQ" },
    { href: "/blog", label: "Blog" },
    { href: "/guides", label: "Guides & Tutoriels" },
    { href: "/aide", label: "Centre d’aide" },
  ];

  const socialLinks = [
    { icon: Facebook,  href: "https://www.facebook.com/profile.php?id=61579799886242", label: "Facebook" },
    { icon: Twitter,   href: "https://x.com/ForsaFinder",                               label: "Twitter" },
    { icon: Linkedin,  href: "https://www.linkedin.com/company/108788266/",             label: "LinkedIn" },
    { icon: Instagram, href: "https://www.instagram.com/forsafinder/",                  label: "Instagram" },
  ];

  return (
    <footer className="border-border bg-background border-t">
      <div className="mx-auto max-w-7xl px-4 py-12">
        {/* Top grid */}
        <div className="grid grid-cols-1 gap-10 md:grid-cols-4">
          {/* Brand + about + socials */}
          <div>
            <div className="mb-4 flex items-center space-x-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-white">
                <span className="text-sm font-bold">FF</span>
              </div>
              <span className="text-foreground text-xl font-bold">ForsaFinder</span>
            </div>

            <p className="text-muted-foreground mb-6 text-sm leading-relaxed">
              La plateforme qui connecte les étudiants marocains aux meilleures
              opportunités de stages, emplois et networking.
            </p>

            <div className="flex space-x-4">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    aria-label={social.label}
                    className="flex h-10 w-10 items-center justify-center rounded-lg border border-border text-muted-foreground transition hover:bg-accent hover:text-accent-foreground"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Icon className="h-5 w-5" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-foreground mb-4 text-lg font-semibold">Navigation</h3>
            <ul className="space-y-3">
              {navigationLinks.map((link) => (
                <li key={link.href}>
                  <Link to={link.href} className="text-muted-foreground transition-colors hover:text-foreground">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* ✅ Ressources */}
          <div>
            <h3 className="text-foreground mb-4 text-lg font-semibold">Ressources</h3>
            <ul className="space-y-3">
              {ressourcesLinks.map((link) => (
                <li key={link.href}>
                  <Link to={link.href} className="text-muted-foreground transition-colors hover:text-foreground">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-foreground mb-4 text-lg font-semibold">Contact</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Mail className="text-primary h-5 w-5" />
                <span className="text-muted-foreground text-sm">contact@forsafinder.ma</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="text-primary h-5 w-5" />
                <span className="text-muted-foreground text-sm">+212 5 22 XX XX XX</span>
              </div>
              <div className="flex items-center space-x-3">
                <MapPin className="text-primary h-5 w-5" />
                <span className="text-muted-foreground text-sm">Casablanca, Maroc</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom section */}
        <div className="border-border mt-12 flex flex-col items-center justify-between border-t pt-8 md:flex-row">
          <p className="text-muted-foreground text-sm">
            © {new Date().getFullYear()} ForsaFinder. Tous droits réservés.
          </p>
          <div className="mt-4 flex space-x-6 text-sm md:mt-0">
            <Link to="/privacy" className="text-muted-foreground transition-colors hover:text-foreground">
              Politique de confidentialité
            </Link>
            <Link to="/terms" className="text-muted-foreground transition-colors hover:text-foreground">
              Conditions d&apos;utilisation
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
