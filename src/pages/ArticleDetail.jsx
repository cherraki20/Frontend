import { useParams, Link } from "react-router-dom";

/**
 * نفس الصور والمعطيات اللي كاينين فـ Actualites.jsx
 * (خلّيتها هنا باش ما نبدّلش الكود ديال Actualites نهائياً)
 */
const PHOTOS = {
  secteurs:
    "https://images.pexels.com/photos/3183197/pexels-photo-3183197.jpeg?auto=compress&cs=tinysrgb&w=1600&h=900",
  entretien:
    "https://images.pexels.com/photos/4226263/pexels-photo-4226263.jpeg?auto=compress&cs=tinysrgb&w=1600&h=900",
  um5:
    "https://images.pexels.com/photos/3059748/pexels-photo-3059748.jpeg?auto=compress&cs=tinysrgb&w=1600&h=900",
  competences:
    "https://images.pexels.com/photos/3861964/pexels-photo-3861964.jpeg?auto=compress&cs=tinysrgb&w=1600&h=900",
  success:
    "https://images.pexels.com/photos/3184405/pexels-photo-3184405.jpeg?auto=compress&cs=tinysrgb&w=1600&h=900",
  salaires:
    "https://images.pexels.com/photos/259027/pexels-photo-259027.jpeg?auto=compress&cs=tinysrgb&w=1600&h=900",
};

const ARTICLES = [
  {
    id: 1,
    title: "Les secteurs qui recrutent le plus en 2024 au Maroc",
    excerpt:
      "Découvrez les domaines d'activité qui offrent le plus d'opportunités aux jeunes diplômés cette année.",
    content:
      "Le marché de l'emploi marocain connaît une transformation majeure en 2024. Le digital (dev, data, cybersécurité), l'industrie automobile/aéronautique, l'offshoring, l'agroalimentaire et l'énergie connaissent une forte demande. Misez sur un PFE long, un portfolio (GitHub/Behance) et un profil LinkedIn optimisé.",
    photo: PHOTOS.secteurs,
    category: "Emploi",
    author: "Sarah Bennani",
    date: "2024-01-15",
    readTime: "5 min",
  },
  {
    id: 2,
    title: "Comment réussir son entretien d'embauche à distance",
    excerpt:
      "Nos conseils pour faire bonne impression lors d'un entretien vidéo et décrocher le poste de vos rêves.",
    content:
      "Préparez votre setup (connexion, lumière, micro), répétez vos réponses, illustrez par des projets concrets et terminez par des questions pertinentes. Souriez, regardez la caméra et soignez la posture.",
    photo: PHOTOS.entretien,
    category: "Conseils",
    author: "Ahmed Alami",
    date: "2024-01-12",
    readTime: "3 min",
  },
  {
    id: 3,
    title: "Nouvelle partenariat avec l'Université Mohammed V",
    excerpt:
      "ForsaFinder s'associe avec l'UM5 pour faciliter l'accès aux stages pour les étudiants.",
    content:
      "Ce partenariat apporte job-datings, coaching CV et accès prioritaire aux offres partenaires pour les étudiants de l’UM5. Des ateliers réguliers seront organisés sur le campus.",
    photo: PHOTOS.um5,
    category: "Partenariats",
    author: "Redaction ForsaFinder",
    date: "2024-01-10",
    readTime: "2 min",
  },
  {
    id: 4,
    title: "Les compétences digitales les plus demandées",
    excerpt:
      "Tour d'horizon des compétences numériques incontournables pour booster votre carrière.",
    content:
      "Front-end moderne (React), back-end (Node, Python), data (SQL, BI), cloud (Docker, Kubernetes) et UX. Construisez un parcours progressif et documentez vos projets.",
    photo: PHOTOS.competences,
    category: "Formation",
    author: "Laila Benali",
    date: "2024-01-08",
    readTime: "4 min",
  },
  {
    id: 5,
    title: "Success Story: De stagiaire à manager en 2 ans",
    excerpt:
      "Portrait de Youssef, ancien utilisateur de ForsaFinder devenu manager dans une startup tech.",
    content:
      "Grâce à un mentorat actif, des missions variées et une forte curiosité, Youssef est passé de stagiaire à manager. Les soft skills et les contributions open-source ont fait la différence.",
    photo: PHOTOS.success,
    category: "Success Story",
    author: "Fatima Zahra",
    date: "2024-01-05",
    readTime: "6 min",
  },
  {
    id: 6,
    title: "Guide des salaires 2024 pour les jeunes diplômés",
    excerpt:
      "Découvrez les fourchettes de salaires par secteur et niveau d'expérience au Maroc.",
    content:
      "Connaître sa valeur permet de mieux négocier. Les salaires varient selon la ville, le secteur et la stack. Renseignez-vous auprès d’alumni et de rapports sectoriels.",
    photo: PHOTOS.salaires,
    category: "Emploi",
    author: "Omar Benjelloun",
    date: "2024-01-03",
    readTime: "7 min",
  },
];

export default function ArticleDetail() {
  const { id } = useParams();
  const numericId = Number(id);
  const article = ARTICLES.find((a) => a.id === numericId);

  if (!article) {
    return (
      <section className="mx-auto max-w-7xl px-4 py-16">
        <h1 className="mb-4 text-2xl font-bold">Article introuvable</h1>
        <Link to="/actualites" className="text-primary underline">
          ⟵ Retour aux actualités
        </Link>
      </section>
    );
  }

  return (
    <article className="mx-auto max-w-3xl px-4 py-10">
      <Link to="/actualites" className="text-primary underline">
        ⟵ Retour aux actualités
      </Link>

      <h1 className="mt-4 text-3xl font-extrabold">{article.title}</h1>

      <div className="mt-2 flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
        <span>👤 {article.author}</span>
        <span>📅 {article.date}</span>
        <span>⏱ {article.readTime}</span>
        <span className="rounded-full bg-gray-100 px-2 py-0.5 text-xs text-gray-700">
          {article.category}
        </span>
      </div>

      <img
        src={article.photo}
        alt={article.title}
        className="mt-6 w-full rounded-xl object-cover"
        loading="lazy"
        crossOrigin="anonymous"
        referrerPolicy="no-referrer"
        onError={(e) => {
          e.currentTarget.onerror = null;
          e.currentTarget.src = "/placeholder.svg";
        }}
      />

      <div className="prose prose-lg mt-6 max-w-none">
        <p className="leading-relaxed">{article.excerpt}</p>
        <p className="leading-relaxed mt-4 whitespace-pre-line">{article.content}</p>
      </div>
    </article>
  );
}
