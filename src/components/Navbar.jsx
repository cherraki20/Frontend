// src/components/Navbar.jsx
import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, User, Building } from "lucide-react";
import { useAuth } from "../hooks/useAuth";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const { user, logout } = useAuth();

  // نشط اللينك حتى فصفحات فرعية (startsWith)
  const isActive = (path) =>
    location.pathname === path || location.pathname.startsWith(path + "/");

  const isCompany = user?.type === "company";
  const isStudent = user?.type === "student";
  const showOpportunities = !user || isStudent; // مخفي على الشركة فقط

  // الروابط الأساسية
  const baseLinks = [
    { href: "/", label: "Accueil" },
    { href: "/actualites", label: "Actualités" },
    ...(showOpportunities ? [{ href: "/opportunities", label: "Opportunités" }] : []),
  ];

  const authedLinks = user ? [{ href: "/dashboard", label: "Dashboard" }] : [];
  const navLinks = [...baseLinks, ...authedLinks, { href: "/contact", label: "Contactez-nous" }];

  return (
    <nav className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4">
        {/* Logo */}
        <Link to="/" className="flex items-center space-x-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
            <span className="text-sm font-bold text-primary-foreground">FF</span>
          </div>
          <span className="text-xl font-bold text-foreground">ForsaFinder</span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center space-x-6 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              to={link.href}
              className={[
                "text-sm font-medium transition-colors",
                isActive(link.href)
                  ? "border-b-2 border-primary pb-1 text-primary"
                  : "text-muted-foreground hover:text-foreground",
              ].join(" ")}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Auth Section (Desktop) */}
        <div className="hidden items-center space-x-4 md:flex">
          {user ? (
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2 rounded-lg bg-muted px-3 py-1">
                {isStudent ? (
                  <User className="h-4 w-4 text-primary" />
                ) : (
                  <Building className="h-4 w-4 text-primary" />
                )}
                <span className="text-sm font-medium text-foreground">{user.name}</span>
              </div>
              <button
                onClick={logout}
                className="text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                Déconnexion
              </button>
            </div>
          ) : (
            <>
              <Link
                to="/login"
                className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                Connexion
              </Link>
              <Link
                to="/register"
                className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
              >
                Inscription
              </Link>
            </>
          )}
        </div>

        {/* Mobile menu button */}
        <div className="md:hidden">
          <button
            onClick={() => setIsOpen((v) => !v)}
            className="text-muted-foreground transition-colors hover:text-primary"
            aria-label="Toggle menu"
            aria-expanded={isOpen}
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="border-t border-border md:hidden">
          <div className="flex flex-col space-y-3 px-4 py-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                onClick={() => setIsOpen(false)}
                className={[
                  "rounded-lg px-4 py-2 text-sm font-medium transition-colors",
                  isActive(link.href)
                    ? "bg-primary/5 text-primary"
                    : "text-muted-foreground hover:bg-muted hover:text-primary",
                ].join(" ")}
              >
                {link.label}
              </Link>
            ))}

            {user ? (
              <div className="mt-2 border-t border-border pt-4">
                <div className="mb-3 flex items-center space-x-2">
                  {isStudent ? (
                    <User className="h-4 w-4 text-primary" />
                  ) : (
                    <Building className="h-4 w-4 text-primary" />
                  )}
                  <span className="text-sm font-medium text-foreground">{user.name}</span>
                </div>
                <button
                  onClick={() => {
                    logout();
                    setIsOpen(false);
                  }}
                  className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  Déconnexion
                </button>
              </div>
            ) : (
              <div className="mt-2 space-y-3 border-t border-border pt-4">
                <Link
                  to="/login"
                  onClick={() => setIsOpen(false)}
                  className="block text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
                >
                  Connexion
                </Link>
                <Link
                  to="/register"
                  onClick={() => setIsOpen(false)}
                  className="block rounded-lg bg-primary px-4 py-2 text-center text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
                >
                  Inscription
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
