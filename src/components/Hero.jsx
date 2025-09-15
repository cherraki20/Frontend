// src/components/Hero.jsx
import React from "react";
import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <section className="relative bg-gradient-to-br from-green-50 via-white to-green-50">
      <div className="mx-auto max-w-7xl px-4 pt-6 lg:pt-10">
        <div className="grid items-stretch gap-12 lg:grid-cols-2">
          {/* ----- Left ----- */}
          <div className="flex flex-col justify-center">
            <h1
              className="font-extrabold leading-tight text-foreground 
                         text-3xl sm:text-4xl md:text-5xl lg:text-6xl"
            >
              <span className="text-primary">Transformons</span>
              <br />
              Votre Avenir
              <br />
              Ensemble
            </h1>

            <p className="mt-4 sm:mt-6 max-w-xl text-base sm:text-lg md:text-xl text-muted-foreground">
              ForsaFinder connecte les étudiants marocains aux meilleures
              opportunités : stages, premiers emplois et événements de networking.
            </p>

            <div className="mt-6 sm:mt-8 flex flex-wrap gap-4">
              <Link
                to="/signup"
                className="rounded-xl bg-primary px-6 py-3 font-semibold text-white shadow hover:opacity-95"
              >
                Commencer
              </Link>
              <Link
                to="/opportunities"
                className="rounded-xl border px-6 py-3 font-semibold text-foreground hover:bg-card"
              >
                Voir les offres
              </Link>
            </div>

            {/* Stats */}
            <div className="mt-8 sm:mt-10 grid max-w-2xl grid-cols-3 gap-6">
              <div>
                <div className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-foreground">
                  15K+
                </div>
                <div className="text-sm text-muted-foreground">Étudiants inscrits</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-foreground">
                  2.6K
                </div>
                <div className="text-sm text-muted-foreground">Offres publiées</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-foreground">
                  98%
                </div>
                <div className="text-sm text-muted-foreground">Satisfaction</div>
              </div>
            </div>
          </div>

          {/* ----- Right (image aligned bottom) ----- */}
          <div className="relative flex items-end justify-center">
            <img
              src="/hero.png"
              alt="Étudiant"
              className="max-h-[500px] sm:max-h-[600px] md:max-h-[720px] w-auto select-none object-contain"
            />

            {/* Badges */}
            <div aria-hidden className="pointer-events-none">
              <span className="absolute left-[10%] top-[55%] inline-flex items-center gap-2 rounded-full border bg-white px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm shadow">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                UI/Design
              </span>
              <span className="absolute right-[6%] top-[25%] inline-flex items-center gap-2 rounded-full border bg-white px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm shadow">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                Illustration
              </span>
              <span className="absolute right-[10%] bottom-[5%] inline-flex items-center gap-2 rounded-full border bg-white px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm shadow">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                Creative Branding
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
