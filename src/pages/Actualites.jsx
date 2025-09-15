// src/pages/Actualites.jsx
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, User, ArrowRight, Clock, TrendingUp } from 'lucide-react';

const Actualites = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');

  // روابط صور ثابتة (Pexels). تقدر تبدلهم وقت ما بغيتي.
  const PHOTOS = {
    secteurs:
      'https://images.pexels.com/photos/3183197/pexels-photo-3183197.jpeg?auto=compress&cs=tinysrgb&w=1600&h=900',
    entretien:
      'https://images.pexels.com/photos/4226263/pexels-photo-4226263.jpeg?auto=compress&cs=tinysrgb&w=1600&h=900',
    um5:
      'https://images.pexels.com/photos/3059748/pexels-photo-3059748.jpeg?auto=compress&cs=tinysrgb&w=1600&h=900',
    competences:
      'https://images.pexels.com/photos/3861964/pexels-photo-3861964.jpeg?auto=compress&cs=tinysrgb&w=1600&h=900',
    success:
      'https://images.pexels.com/photos/3184405/pexels-photo-3184405.jpeg?auto=compress&cs=tinysrgb&w=1600&h=900',
    salaires:
      'https://images.pexels.com/photos/259027/pexels-photo-259027.jpeg?auto=compress&cs=tinysrgb&w=1600&h=900',
  };

  // البيانات
  const articles = [
    {
      id: 1,
      title: 'Les secteurs qui recrutent le plus en 2024 au Maroc',
      excerpt:
        "Découvrez les domaines d'activité qui offrent le plus d'opportunités aux jeunes diplômés cette année.",
      content: "Le marché de l'emploi marocain connaît une transformation majeure en 2024...",
      photo: PHOTOS.secteurs,
      category: 'Emploi',
      author: 'Sarah Bennani',
      date: '2024-01-15',
      readTime: '5 min',
      featured: true,
    },
    {
      id: 2,
      title: "Comment réussir son entretien d'embauche à distance",
      excerpt:
        "Nos conseils pour faire bonne impression lors d'un entretien vidéo et décrocher le poste de vos rêves.",
      content: 'Avec la généralisation du télétravail, les entretiens à distance...',
      photo: PHOTOS.entretien,
      category: 'Conseils',
      author: 'Ahmed Alami',
      date: '2024-01-12',
      readTime: '3 min',
      featured: false,
    },
    {
      id: 3,
      title: "Nouvelle partenariat avec l'Université Mohammed V",
      excerpt:
        "ForsaFinder s'associe avec l'UM5 pour faciliter l'accès aux stages pour les étudiants.",
      content: "Nous sommes fiers d'annoncer notre nouveau partenariat...",
      photo: PHOTOS.um5,
      category: 'Partenariats',
      author: 'Redaction ForsaFinder',
      date: '2024-01-10',
      readTime: '2 min',
      featured: true,
    },
    {
      id: 4,
      title: 'Les compétences digitales les plus demandées',
      excerpt:
        "Tour d'horizon des compétences numériques incontournables pour booster votre carrière.",
      content: 'Dans un monde de plus en plus digitalisé...',
      photo: PHOTOS.competences,
      category: 'Formation',
      author: 'Laila Benali',
      date: '2024-01-08',
      readTime: '4 min',
      featured: false,
    },
    {
      id: 5,
      title: 'Success Story: De stagiaire à manager en 2 ans',
      excerpt:
        "Portrait de Youssef, ancien utilisateur de ForsaFinder devenu manager dans une startup tech.",
      content: 'Youssef avait 22 ans quand il a trouvé son premier stage...',
      photo: PHOTOS.success,
      category: 'Success Story',
      author: 'Fatima Zahra',
      date: '2024-01-05',
      readTime: '6 min',
      featured: true,
    },
    {
      id: 6,
      title: 'Guide des salaires 2024 pour les jeunes diplômés',
      excerpt:
        "Découvrez les fourchettes de salaires par secteur et niveau d'expérience au Maroc.",
      content: 'Connaître sa valeur sur le marché du travail est essentiel...',
      photo: PHOTOS.salaires,
      category: 'Emploi',
      author: 'Omar Benjelloun',
      date: '2024-01-03',
      readTime: '7 min',
      featured: false,
    },
  ];

  const categories = ['all', 'Emploi', 'Conseils', 'Formation', 'Partenariats', 'Success Story'];

  const filteredArticles =
    selectedCategory === 'all'
      ? articles
      : articles.filter((article) => article.category === selectedCategory);

  const featuredAll = articles.filter((a) => a.featured);
  const nonFeaturedFiltered = filteredArticles.filter((a) => !a.featured);

  const getCategoryColor = (category) => {
    switch (category) {
      case 'Emploi':
        return 'bg-green-100 text-green-800';
      case 'Conseils':
        return 'bg-blue-100 text-blue-800';
      case 'Formation':
        return 'bg-purple-100 text-purple-800';
      case 'Partenariats':
        return 'bg-orange-100 text-orange-800';
      case 'Success Story':
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-10 sm:text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Actualités & <span className="text-gradient">Conseils</span>
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Restez informé des dernières tendances du marché de l&apos;emploi et découvrez nos
            conseils pour booster votre carrière.
          </p>
        </div>
      </div>

      {/* Categories */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex flex-wrap gap-3 mb-12 justify-center sm:justify-start">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-3 rounded-full font-medium transition-all ${
                selectedCategory === category
                  ? 'bg-primary text-white shadow-lg'
                  : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-200'
              }`}
            >
              {category === 'all' ? 'Tous' : category}
            </button>
          ))}
        </div>

        {/* Featured Articles (only when 'all') */}
        {selectedCategory === 'all' && featuredAll.length > 0 && (
          <div className="mb-16">
            <div className="flex items-center mb-8">
              <TrendingUp className="w-6 h-6 text-primary mr-3" />
              <h2 className="text-2xl font-bold text-gray-900">À la une</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredAll.map((article) => (
                <Link
                  key={article.id}
                  to={`/actualites/${article.id}`}
                  className="group relative block rounded-xl border border-gray-200 bg-white p-5 hover:shadow-lg transition-all"
                >
                  {/* IMAGE */}
                  <div className="relative w-full h-48 rounded-lg overflow-hidden mb-4 bg-gray-100">
                    <img
                      src={article.photo}
                      alt={article.title}
                      loading="lazy"
                      crossOrigin="anonymous"
                      referrerPolicy="no-referrer"
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = '/placeholder.svg';
                      }}
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent" />
                  </div>

                  <span
                    className={`absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-medium ${getCategoryColor(
                      article.category
                    )}`}
                  >
                    {article.category}
                  </span>

                  <div className="space-y-3">
                    <h3 className="text-xl font-bold text-gray-900 group-hover:text-primary transition-colors line-clamp-2">
                      {article.title}
                    </h3>
                    <p className="text-gray-600 line-clamp-3">{article.excerpt}</p>

                    <div className="flex items-center justify-between text-sm text-gray-500">
                      <div className="flex items-center space-x-4">
                        <div className="flex items-center">
                          <User className="w-4 h-4 mr-1" />
                          {article.author}
                        </div>
                        <div className="flex items-center">
                          <Calendar className="w-4 h-4 mr-1" />
                          {article.date}
                        </div>
                      </div>
                      <div className="flex items-center">
                        <Clock className="w-4 h-4 mr-1" />
                        {article.readTime}
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Regular Articles */}
        <div>
          {selectedCategory !== 'all' && (
            <div className="flex items-center mb-8">
              <h2 className="text-2xl font-bold text-gray-900">
                Articles - {selectedCategory}
              </h2>
              <span className="ml-3 text-gray-500">({nonFeaturedFiltered.length})</span>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {nonFeaturedFiltered.map((article) => (
              <Link
                key={article.id}
                to={`/actualites/${article.id}`}
                className="group relative block rounded-xl border border-gray-200 bg-white p-5 hover:shadow-lg transition-all"
              >
                {/* IMAGE */}
                <div className="relative w-full h-40 rounded-lg overflow-hidden mb-4 bg-gray-100">
                  <img
                    src={article.photo}
                    alt={article.title}
                    loading="lazy"
                    crossOrigin="anonymous"
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = '/placeholder.svg';
                    }}
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                </div>

                <span
                  className={`absolute top-3 right-3 px-2 py-1 rounded-full text-xs font-medium ${getCategoryColor(
                    article.category
                  )}`}
                >
                  {article.category}
                </span>

                <div className="space-y-3">
                  <h3 className="text-lg font-semibold text-gray-900 group-hover:text-primary transition-colors line-clamp-2">
                    {article.title}
                  </h3>
                  <p className="text-gray-600 text-sm line-clamp-3">{article.excerpt}</p>

                  <div className="flex items-center justify-between text-xs text-gray-500">
                    <div className="flex items-center">
                      <User className="w-3 h-3 mr-1" />
                      {article.author}
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="flex items-center">
                        <Calendar className="w-3 h-3 mr-1" />
                        {article.date}
                      </div>
                      <div className="flex items-center">
                        <Clock className="w-3 h-3 mr-1" />
                        {article.readTime}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center text-primary group-hover:text-primary/80 transition-colors text-sm font-medium pt-2">
                    Lire la suite
                    <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* No Results */}
        {nonFeaturedFiltered.length === 0 && (
          <div className="text-center py-12">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Calendar className="w-12 h-12 text-gray-400" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Aucun article trouvé</h3>
            <p className="text-gray-600 mb-4">
              Aucun article ne correspond à cette catégorie pour le moment.
            </p>
            <button
              onClick={() => setSelectedCategory('all')}
              className="bg-primary hover:bg-primary/90 text-white px-6 py-2 rounded-lg font-medium transition-colors"
            >
              Voir tous les articles
            </button>
          </div>
        )}

        {/* Newsletter CTA */}
        <div className="mt-16 bg-gradient-hero rounded-2xl p-8 text-center text-white">
          <h3 className="text-2xl font-bold mb-4">Restez informé !</h3>
          <p className="text-white/90 mb-6 max-w-2xl mx-auto">
            Recevez chaque semaine nos derniers articles et conseils carrière directement dans votre boîte mail.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
            <input
              type="email"
              placeholder="Votre adresse email"
              className="flex-1 px-4 py-3 rounded-lg text-gray-900 focus:ring-2 focus:ring-white/20 focus:outline-none"
            />
            <button className="bg-white hover:bg-gray-50 text-primary px-6 py-3 rounded-lg font-semibold transition-colors">
              S&apos;abonner
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Actualites;
