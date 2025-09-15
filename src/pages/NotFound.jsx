import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Check, Star, Zap, Crown, Users, BarChart3, MessageSquare, Shield } from 'lucide-react';

const NosTarifs = () => {
  const navigate = useNavigate();

  const plans = [
    {
      name: 'Basique',
      price: '299',
      period: '/mois',
      description: 'Parfait pour les petites entreprises qui débutent dans le recrutement',
      icon: Users,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
      borderColor: 'border-blue-200',
      features: [
        "Jusqu'à 3 offres d'emploi actives",
        'Accès aux CV des candidats',
        'Support par email',
        'Tableau de bord basique',
        'Gestion des candidatures',
      ],
      limitations: ['Fonctionnalités limitées', 'Pas de support prioritaire'],
    },
    {
      name: 'Professionnel',
      price: '599',
      period: '/mois',
      description: 'Idéal pour les entreprises en croissance avec des besoins de recrutement réguliers',
      icon: Zap,
      color: 'text-green-600',
      bgColor: 'bg-green-50',
      borderColor: 'border-green-500',
      isPopular: true,
      features: [
        "Offres d'emploi illimitées",
        'Recherche avancée de candidats',
        'Analytics et rapports détaillés',
        'Support prioritaire',
        "Gestion d'équipe (5 utilisateurs)",
        "Templates d'emails personnalisés",
        'Intégration calendrier',
      ],
      limitations: [],
    },
    {
      name: 'Entreprise',
      price: '1299',
      period: '/mois',
      description: 'Solution complète pour les grandes entreprises avec des besoins avancés',
      icon: Crown,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50',
      borderColor: 'border-purple-200',
      features: [
        'Tout du plan Professionnel',
        'Utilisateurs illimités',
        'API complète',
        'Support dédié 24/7',
        'Formation personnalisée',
        'Branding personnalisé',
        'SLA garanti',
        'Intégrations sur mesure',
      ],
      limitations: [],
    },
  ];

  const additionalFeatures = [
    {
      icon: BarChart3,
      title: 'Analytics avancés',
      description: 'Suivez vos métriques de recrutement avec des rapports détaillés',
    },
    {
      icon: MessageSquare,
      title: 'Communication intégrée',
      description: 'Messagerie intégrée pour communiquer directement avec les candidats',
    },
    {
      icon: Shield,
      title: 'Sécurité renforcée',
      description: 'Vos données sont protégées avec un chiffrement de niveau bancaire',
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:flex items-center justify-between h-16">
          <div className="flex items-center space-x-4">
            <button
              onClick={() => navigate('/dashboard')}
              className="flex items-center space-x-2 text-slate-600 hover:text-slate-900"
            >
              <ArrowLeft className="w-5 h-5" />
              <span>Retour au dashboard</span>
            </button>
          </div>
          <h1 className="text-lg font-semibold text-slate-900">Plans et tarifs</h1>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header Section */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">
            Choisissez le plan qui correspond à vos besoins
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Des solutions flexibles pour toutes les tailles d&apos;entreprises. Commencez
            gratuitement et évoluez selon vos besoins.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative bg-white rounded-xl border-2 ${plan.borderColor} p-8 ${
                plan.isPopular ? 'shadow-xl scale-105' : 'shadow-lg'
              }`}
            >
              {plan.isPopular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="bg-green-500 text-white px-4 py-2 rounded-full text-sm font-medium flex items-center">
                    <Star className="w-4 h-4 mr-1" />
                    Plus populaire
                  </span>
                </div>
              )}

              <div className="text-center mb-8">
                <div
                  className={`w-16 h-16 ${plan.bgColor} rounded-xl flex items-center justify-center mx-auto mb-4`}
                >
                  <plan.icon className={`w-8 h-8 ${plan.color}`} />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-2">{plan.name}</h3>
                <p className="text-slate-600 text-sm mb-4">{plan.description}</p>
                <div className="flex items-end justify-center">
                  <span className="text-4xl font-bold text-slate-900">{plan.price}</span>
                  <span className="text-slate-600 ml-1">MAD{plan.period}</span>
                </div>
              </div>

              <div className="space-y-4 mb-8">
                {plan.features.map((feature, index) => (
                  <div key={index} className="flex items-start">
                    <Check className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-slate-700">{feature}</span>
                  </div>
                ))}
              </div>

              <button
                className={`w-full py-3 px-6 rounded-lg font-medium transition-colors ${
                  plan.isPopular
                    ? 'bg-green-600 hover:bg-green-700 text-white'
                    : 'bg-slate-100 hover:bg-slate-200 text-slate-900'
                }`}
              >
                {plan.isPopular ? 'Commencer maintenant' : 'Choisir ce plan'}
              </button>

              <p className="text-center text-slate-500 text-xs mt-4">
                Pas d&apos;engagement, annulez à tout moment
              </p>
            </div>
          ))}
        </div>

        {/* Additional Features */}
        <div className="bg-white rounded-xl border border-slate-200 p-8 mb-8">
          <h3 className="text-2xl font-bold text-slate-900 text-center mb-8">
            Fonctionnalités incluses dans tous les plans
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {additionalFeatures.map((feature, index) => (
              <div key={index} className="text-center">
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <feature.icon className="w-6 h-6 text-blue-600" />
                </div>
                <h4 className="font-semibold text-slate-900 mb-2">{feature.title}</h4>
                <p className="text-slate-600 text-sm">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* FAQ Section */}
        <div className="bg-white rounded-xl border border-slate-200 p-8">
          <h3 className="text-2xl font-bold text-slate-900 text-center mb-8">Questions fréquentes</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h4 className="font-semibold text-slate-900 mb-2">Puis-je changer de plan à tout moment ?</h4>
              <p className="text-slate-600 text-sm">
                Oui, vous pouvez upgrader ou downgrader votre plan à tout moment. Les changements prennent effet
                immédiatement.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-slate-900 mb-2">Y a-t-il des frais cachés ?</h4>
              <p className="text-slate-600 text-sm">
                Non, nos tarifs sont transparents. Ce que vous voyez est ce que vous payez, sans frais supplémentaires.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-slate-900 mb-2">Offrez-vous un essai gratuit ?</h4>
              <p className="text-slate-600 text-sm">
                Oui, tous nos plans incluent un essai gratuit de 14 jours, sans engagement ni carte de crédit requise.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-slate-900 mb-2">Comment annuler mon abonnement ?</h4>
              <p className="text-slate-600 text-sm">
                Vous pouvez annuler votre abonnement à tout moment depuis votre dashboard ou en contactant notre support.
              </p>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center mt-12">
          <p className="text-slate-600 mb-4">
            Besoin d&apos;aide pour choisir ? Notre équipe est là pour vous accompagner.
          </p>
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-medium">
            Contacter notre équipe
          </button>
        </div>
      </div>
    </div>
  );
};

export default NosTarifs;
