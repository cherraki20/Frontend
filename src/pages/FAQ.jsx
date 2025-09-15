import { useMemo, useState } from "react";
import { Search, HelpCircle, Users, Building2, ShieldCheck, Settings } from "lucide-react";

const faqsData = [
  // Étudiants
  {
    cat: "Étudiants",
    icon: Users,
    items: [
      {
        q: "Comment créer un compte étudiant ?",
        a: "Cliquez sur « Inscription », choisissez « Étudiant », remplissez le formulaire puis validez l’email reçu.",
      },
      {
        q: "Comment postuler à une opportunité ?",
        a: "Allez à la page « Opportunités », filtrez selon vos critères, ouvrez l’offre puis cliquez sur « Postuler ». Joignez votre CV et confirmez.",
      },
      {
        q: "Je n’ai pas de CV, comment faire ?",
        a: "Utilisez notre modèle gratuit (format PDF/Word) dans la page Guides. Vous pouvez aussi générer un CV via le builder intégré (bientôt).",
      },
      {
        q: "Puis-je suivre mes candidatures ?",
        a: "Oui, depuis « Dashboard » → « Candidatures », vous verrez le statut (envoyée, vue, en entretien, acceptée…).",
      },
    ],
  },
  // Entreprises
  {
    cat: "Entreprises",
    icon: Building2,
    items: [
      {
        q: "Comment publier une offre ?",
        a: "Créez un compte entreprise, puis ouvrez « Publier une offre ». Remplissez le titre, la mission, le profil, la rémunération et publiez.",
      },
      {
        q: "Comment gérer les candidatures ?",
        a: "Dans « Dashboard » entreprise → « Candidatures », filtrez, exportez et contactez les candidats en un clic.",
      },
      {
        q: "Facturation et tarifs",
        a: "Consultez la page « Nos tarifs ». Les plans incluent la visibilité premium, les annonces en vedette et l’accès à la base de talents.",
      },
    ],
  },
  // Sécurité & Compte
  {
    cat: "Compte & Sécurité",
    icon: ShieldCheck,
    items: [
      {
        q: "J’ai oublié mon mot de passe",
        a: "Depuis la page « Connexion », cliquez sur « Mot de passe oublié » et suivez les étapes envoyées par email.",
      },
      {
        q: "Comment supprimer mon compte ?",
        a: "Envoyez une demande via « Centre d’aide » ou depuis « Préférences » → « Supprimer mon compte ». La suppression est irréversible.",
      },
      {
        q: "Protection de mes données",
        a: "Nous respectons la réglementation en vigueur. Consultez « Politique de confidentialité » pour les détails de conservation et d’usage.",
      },
    ],
  },
];

export default function FAQ() {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    if (!query.trim()) return faqsData;
    const q = query.toLowerCase();
    return faqsData
      .map(section => ({
        ...section,
        items: section.items.filter(
          it =>
            it.q.toLowerCase().includes(q) ||
            it.a.toLowerCase().includes(q) ||
            section.cat.toLowerCase().includes(q)
        ),
      }))
      .filter(s => s.items.length > 0);
  }, [query]);

  return (
    <div className="max-w-5xl mx-auto p-8">
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold mb-2">FAQ – Questions fréquentes</h1>
        <p className="text-muted-foreground">
          Trouvez rapidement des réponses. Si besoin, visitez le <a href="/aide" className="text-primary hover:underline">Centre d’aide</a>.
        </p>
      </div>

      {/* Search */}
      <div className="relative mb-10">
        <Search className="w-5 h-5 absolute left-3 top-3 text-muted-foreground" />
        <input
          className="w-full pl-10 pr-4 py-3 rounded-lg border border-border bg-card focus:outline-none focus:ring-2 focus:ring-primary/20"
          placeholder="Rechercher une question…"
          value={query}
          onChange={e => setQuery(e.target.value)}
        />
      </div>

      {/* Sections */}
      <div className="space-y-8">
        {filtered.map((section, idx) => {
          const Icon = section.icon ?? HelpCircle;
          return (
            <div key={idx}>
              <div className="flex items-center gap-2 mb-3">
                <Icon className="w-5 h-5 text-primary" />
                <h2 className="text-xl font-semibold">{section.cat}</h2>
              </div>

              <div className="divide-y divide-border rounded-lg border border-border bg-card">
                {section.items.map((item, i) => (
                  <details key={i} className="group p-4">
                    <summary className="cursor-pointer font-medium text-foreground list-none flex items-center justify-between">
                      {item.q}
                      <span className="ml-4 text-muted-foreground group-open:rotate-180 transition">▾</span>
                    </summary>
                    <p className="mt-3 text-muted-foreground">{item.a}</p>
                  </details>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* CTA */}
      <div className="mt-10 p-5 rounded-lg border border-dashed border-border">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
          <div className="text-muted-foreground">
            Vous n’avez pas trouvé la réponse ? Notre équipe peut vous aider.
          </div>
          <a href="/aide" className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90">
            <Settings className="w-4 h-4" /> Ouvrir le Centre d’aide
          </a>
        </div>
      </div>
    </div>
  );
}
