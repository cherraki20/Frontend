import * as React from "react";
import { ArrowRight, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";

const CTA = () => {
  return (
    <section className="relative overflow-hidden py-20 bg-gradient-to-br from-primary via-primary to-primary/80">
      {/* Background decorations */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute top-20 left-20 h-40 w-40 rounded-full bg-white/10 blur-2xl" />
        <div className="absolute bottom-20 right-20 h-60 w-60 rounded-full bg-white/5 blur-3xl" />
        <div className="absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/5 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-4xl px-4">
        <div className="mb-6 flex justify-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/20 backdrop-blur-sm">
            <Sparkles className="h-8 w-8 text-white" />
          </div>
        </div>

        {/* Content */}
        <h2 className="text-center text-3xl font-bold leading-tight text-white md:text-5xl">
          ForsaFinder
        </h2>

        <p className="mt-4 text-center text-lg text-white/80">
          Trouvez et suivez les meilleures opportunités. Rejoignez la
          communauté et commencez aujourd’hui.
        </p>

        {/* CTAs */}
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link
            to="/register"
            className="inline-flex items-center gap-2 rounded-xl bg-white px-8 py-4 font-semibold text-primary transition hover:bg-white/90"
          >
            Créer un compte
            <ArrowRight className="h-5 w-5" />
          </Link>

          <Link
            to="/opportunites"
            className="inline-flex items-center gap-2 rounded-xl border-2 border-white/30 px-8 py-4 font-semibold text-white backdrop-blur-sm transition hover:bg-white/10"
          >
            Voir les opportunités
          </Link>
        </div>

        {/* Small perks */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-white/80">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-white/60" />
            <span className="text-sm">Inscription gratuite</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-white/60" />
            <span className="text-sm">Aucun engagement</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-white/60" />
            <span className="text-sm">Support inclus</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;
