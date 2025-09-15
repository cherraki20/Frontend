// src/pages/Guides.jsx
import { FileDown, CheckCircle2, GraduationCap, Briefcase, Settings } from "lucide-react";

const guides = [
  {
    title: "Trouver son premier stage en 30 jours",
    points: [
      "Construire un CV clair (1 page) orienté résultats",
      "Optimiser son profil LinkedIn (photo, titre, mots-clés)",
      "Cibler 30 entreprises et personnaliser les candidatures",
      "Suivre les relances avec un tableau simple",
    ],
    // ✅ رابط فعلي داخل public/
    cta: { text: "Télécharger le guide (PDF)", href: "/files/guide-etudiant-30-jours.pdf", download: true },
    icon: GraduationCap,
  },
  {
    title: "Guide entreprise : attirer les meilleurs talents",
    points: [
      "Rédiger une fiche de poste claire et inclusive",
      "Mettre en avant marque employeur et avantages",
      "Répondre vite et offrir un feedback structuré",
      "Proposer un parcours d’intégration",
    ],
    cta: { text: "Télécharger le guide (PDF)", href: "/files/guide-entreprise-talents.pdf", download: true },
    icon: Briefcase,
  },
  {
    title: "Checklist entretien d’embauche",
    points: [
      "Préparer 5 exemples STAR (Situation, Tâche, Action, Résultat)",
      "Connaître l’entreprise et poser 3 questions pertinentes",
      "Tester micro/caméra si entretien en ligne",
      "Arriver 10 min en avance",
    ],
    cta: { text: "Télécharger la checklist", href: "/files/checklist-entretien.pdf", download: true },
    icon: Settings,
  },
];

export default function Guides() {
  return (
    <div className="max-w-6xl mx-auto p-8">
      <h1 className="text-3xl md:text-4xl font-bold mb-2">Guides & Tutoriels</h1>
      <p className="text-muted-foreground mb-8">
        Des ressources pas-à-pas pour vous aider à décrocher un stage ou un premier emploi.
      </p>

      <div className="grid gap-6 md:grid-cols-2">
        {guides.map((g, i) => {
          const Icon = g.icon ?? CheckCircle2;
          return (
            <div key={i} className="rounded-xl border border-border bg-card p-6">
              <div className="flex items-center gap-2 mb-3">
                <Icon className="w-5 h-5 text-primary" />
                <h2 className="text-xl font-semibold">{g.title}</h2>
              </div>
              <ul className="space-y-2 text-muted-foreground">
                {g.points.map((p, pi) => (
                  <li key={pi} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 mt-1 text-primary" />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>

              <a
                href={g.cta.href}
                // 👇 إذا بغيتي يْتهبط مباشرة استعمل download (خدم مع نفس الدومين)
                download={g.cta.download ? "" : undefined}
                // 👇 إذا بغيتي يتفتح فتبويب جديد (مشاهدة داخلة للمتصفح)
                target={g.cta.download ? undefined : "_blank"}
                rel={g.cta.download ? undefined : "noopener noreferrer"}
                className="mt-4 inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-border hover:bg-accent"
              >
                <FileDown className="w-4 h-4" />
                {g.cta.text}
              </a>
            </div>
          );
        })}
      </div>
    </div>
  );
}
