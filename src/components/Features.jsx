import * as React from "react";
import {
  Briefcase,
  GraduationCap,
  Network,
  HeadphonesIcon,
  Building2,     // ✅ جديد
  TrendingUp,    // ✅ جديد
  Star           // ✅ جديد
} from "lucide-react";

const Features = () => {
  const features = [
    {
      icon: Briefcase,
      title: "Stages de Qualité",
      description:
        "Accédez à des milliers d'offres de stages dans les meilleures entreprises du Maroc.",
      gradient: "from-blue-500 to-blue-600",
    },
    {
      icon: GraduationCap,
      title: "Premiers Emplois",
      description:
        "Trouvez votre premier emploi grâce à notre réseau d'entreprises partenaires.",
      gradient: "from-green-500 to-green-600",
    },
    {
      icon: Network,
      title: "Networking Pro",
      description:
        "Connectez-vous avec des professionnels et développez votre réseau.",
      gradient: "from-purple-500 to-purple-600",
    },
    {
      icon: HeadphonesIcon,
      title: "Support 24/7",
      description:
        "Notre équipe vous accompagne à chaque étape de votre recherche.",
      gradient: "from-orange-500 to-orange-600",
    },
  ];

  return (
    <section className="py-20 bg-background">
      <div className="mx-auto max-w-7xl px-4">
        {/* Header */}
        <div className="mb-16 text-center">
          <h2 className="text-3xl font-bold text-foreground md:text-5xl">
            Pourquoi{" "}
            <span className="bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
              ForsaFinder
            </span>{" "}
            ?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            Nous offrons une plateforme complète pour accompagner les étudiants
            dans leur transition vers le monde professionnel.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="card-feature rounded-2xl border bg-card p-6 shadow-sm transition hover:shadow-md"
            >
              <div
                className={`mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-r ${feature.gradient}`}
              >
                <feature.icon className="h-6 w-6 text-white" />
              </div>

              <h3 className="mb-3 text-xl font-semibold text-foreground">
                {feature.title}
              </h3>
              <p className="leading-relaxed text-muted-foreground">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* Additional Info */}
        <div className="mt-16 rounded-2xl border border-border bg-gradient-to-r from-primary/5 to-primary/10 p-8 text-center">
          <h3 className="mb-4 text-2xl font-bold text-foreground">
            Plus de 15&nbsp;000 étudiants nous font confiance
          </h3>
          <p className="mx-auto mb-6 max-w-2xl text-muted-foreground">
            Rejoignez la communauté ForsaFinder et découvrez toutes les
            opportunités qui vous attendent.
          </p>

          {/* ✅ badges بنفس الستايل، غير بدّلنا الأيقونات */}
          <div className="flex flex-wrap justify-center gap-4 text-sm text-muted-foreground">
            <span className="rounded-full border border-border bg-card px-4 py-2 shadow-sm inline-flex items-center gap-2">
              <GraduationCap className="w-4 h-4 text-primary" />
              <span>Universités partenaires</span>
            </span>

            <span className="rounded-full border border-border bg-card px-4 py-2 shadow-sm inline-flex items-center gap-2">
              <Building2 className="w-4 h-4 text-primary" />
              <span>+500 entreprises</span>
            </span>

            <span className="rounded-full border border-border bg-card px-4 py-2 shadow-sm inline-flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-primary" />
              <span>98% de réussite</span>
            </span>

            <span className="rounded-full border border-border bg-card px-4 py-2 shadow-sm inline-flex items-center gap-2">
              <Star className="w-4 h-4 text-primary" />
              <span>Support premium</span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;
