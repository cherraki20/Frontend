// src/pages/company/CompanyDashboard.jsx
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { useFormattedDate } from '../hooks/useFormattedDate';
import { usePreferences } from '../providers/PreferencesProvider';
import { t } from '../lib/translations';

import {
  BarChart3,
  Users,
  Clock,
  CheckCircle,
  Plus,
  Calendar,
  DollarSign,
  TrendingUp,
  MessageSquare,
  Settings,
  Bell,
  UserCircle,
  Briefcase,
  Mail,
  Phone,
  Video,
  Building,
  Menu,
  X,
} from 'lucide-react';

import { Popover, PopoverContent, PopoverTrigger } from '../components/ui/popover';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '../components/ui/dialog';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';

// ✏️ عدّل المسارات هنا إذا كانت مختلفة في App.jsx
const ROUTES = {
  publish: '/publier-offre',
  candidates: '/gerer-candidats',
  schedule: '/planifier-entretien',
  pricing: '/nos-tarifs',
  offers: '/job-management',      // مثال: بدّلها إلى /company/offres إذا هكذا عندك
  apps: '/gerer-candidats',       // مثال: بدّلها إلى /company/candidats إذا هكذا عندك
};

const CompanyDashboard = () => {
  const { user } = useAuth();
  const { preferences } = usePreferences();
  const { formatDate, formatRelativeTime } = useFormattedDate();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState('overview');
  const [isMessagesOpen, setIsMessagesOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false); // Drawer للموبايل

  // Mock data
  const offers = [
    { id: 1, title: 'Développeur Frontend', status: 'active', applications: 25, views: 150, created: '2024-01-10' },
    { id: 2, title: 'Designer UX/UI', status: 'paused', applications: 18, views: 89, created: '2024-01-08' },
    { id: 3, title: 'Marketing Digital', status: 'closed', applications: 42, views: 234, created: '2024-01-05' },
  ];

  const applications = [
    { id: 1, candidate: 'Ahmed Benali', offer: 'Développeur Frontend', appliedDate: '2024-01-15', status: 'pending', cv: 'ahmed_cv.pdf' },
    { id: 2, candidate: 'Fatima Zahra', offer: 'Designer UX/UI', appliedDate: '2024-01-14', status: 'selected', cv: 'fatima_cv.pdf' },
    { id: 3, candidate: 'Youssef Alami', offer: 'Marketing Digital', appliedDate: '2024-01-13', status: 'rejected', cv: 'youssef_cv.pdf' },
    { id: 4, candidate: 'Khadija Mansouri', offer: 'Développeur Frontend', appliedDate: '2024-01-12', status: 'pending', cv: 'khadija_cv.pdf' },
  ];

  const companyProfile = user?.type === 'company' ? user.profile : null;

  const notifications = [
    { id: 1, title: 'Nouvelle candidature', message: 'Ahmed Benali a postulé pour Développeur Frontend', time: '5 min', unread: true, type: 'application' },
    { id: 2, title: 'Offre expirée', message: 'Designer UX/UI expire dans 2 jours', time: '2h', unread: true, type: 'warning' },
    { id: 3, title: 'Entretien confirmé', message: 'Entretien avec Fatima Zahra confirmé pour demain', time: '1j', unread: false, type: 'success' },
    { id: 4, title: 'Nouveau message', message: 'Youssef Alami vous a envoyé un message', time: '2j', unread: false, type: 'message' },
  ];

  const messages = [
    { id: 1, sender: 'Ahmed Benali', subject: 'Question sur le poste Frontend', message: "Bonjour, j'aimerais en savoir plus sur les technologies utilisées...", time: '10:30', unread: true, avatar: 'AB' },
    { id: 2, sender: 'Fatima Zahra', subject: 'Disponibilité entretien', message: "Je confirme ma disponibilité pour l'entretien de demain...", time: '09:15', unread: true, avatar: 'FZ' },
    { id: 3, sender: 'Khadija Mansouri', subject: 'Portfolio en ligne', message: 'Voici le lien vers mon portfolio mis à jour...', time: 'Hier', unread: false, avatar: 'KM' },
    { id: 4, sender: 'Youssef Alami', subject: "Merci pour l'opportunité", message: "Je vous remercie pour l'opportunité de candidater...", time: '2j', unread: false, avatar: 'YA' },
  ];

  const stats = [
    {
      label: t('dashboard.active_offers', preferences.language),
      value: offers.filter((o) => o.status === 'active').length,
      icon: TrendingUp,
      color: 'bg-green-500',
      change: '+2 cette semaine',
    },
    {
      label: t('dashboard.applications', preferences.language),
      value: applications.length,
      icon: Users,
      color: 'bg-blue-500',
      change: "+12 aujourd'hui",
    },
    {
      label: t('dashboard.pending', preferences.language),
      value: applications.filter((a) => a.status === 'pending').length,
      icon: Clock,
      color: 'bg-yellow-500',
      change: 'À traiter',
    },
    {
      label: t('dashboard.retained', preferences.language),
      value: applications.filter((a) => a.status === 'selected').length,
      icon: CheckCircle,
      color: 'bg-primary',
      change: 'Ce mois-ci',
    },
  ];

  const getStatusClass = (status) => {
    switch (status) {
      case 'active':
        return 'bg-green-100 text-green-800';
      case 'paused':
        return 'bg-yellow-100 text-yellow-800';
      case 'closed':
        return 'bg-gray-100 text-gray-800';
      case 'selected':
        return 'bg-green-100 text-green-800';
      case 'rejected':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-blue-100 text-blue-800';
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'active':
        return 'Active';
      case 'paused':
        return 'En pause';
      case 'closed':
        return 'Fermée';
      case 'selected':
        return 'Retenu';
      case 'rejected':
        return 'Refusé';
      default:
        return 'En attente';
    }
  };

  const renderOverview = () => (
    <div className="space-y-6">
      {/* Welcome Header */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-xl p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold mb-2">Tableau de bord entreprise</h2>
            <p className="text-blue-100">Gérez efficacement vos recrutements et analysez vos performances</p>
          </div>
          <div className="text-right">
            <p className="text-blue-100 text-sm">Entreprise</p>
            <p className="font-semibold">{companyProfile?.companyName || user?.name}</p>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => {
          const to = index === 0 ? ROUTES.offers : ROUTES.apps;
          return (
            <Link
              key={stat.label}
              to={to}
              className="card-feature hover:shadow-lg transition-all cursor-pointer text-left block"
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`w-12 h-12 ${stat.color} rounded-xl flex items-center justify-center`}>
                  <stat.icon className="w-6 h-6 text-white" />
                </div>
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900 mb-1">{stat.value}</p>
                <p className="text-gray-600 text-sm mb-2">{stat.label}</p>
                <p className="text-xs text-gray-500">{stat.change}</p>
              </div>
            </Link>
          );
        })}
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Applications */}
        <div className="card-premium">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Dernières candidatures</h3>
          <div className="space-y-3">
            {applications.slice(0, 4).map((app) => (
              <div key={app.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                    <Users className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900 text-sm">{app.candidate}</p>
                    <p className="text-xs text-gray-600">{app.offer}</p>
                  </div>
                </div>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusClass(app.status)}`}>
                  {getStatusText(app.status)}
                </span>
              </div>
            ))}
          </div>
          <button onClick={() => setActiveTab('applications')} className="mt-4 text-primary hover:text-primary/80 text-sm font-medium">
            Voir toutes les candidatures →
          </button>
        </div>

        {/* Performance Chart (dummy) */}
        <div className="card-premium">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Performances des offres</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Vues cette semaine</span>
              <span className="font-semibold">473</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div className="bg-primary h-2 rounded-full" style={{ width: '73%' }} />
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Taux de conversion</span>
              <span className="font-semibold text-green-600">12.5%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div className="bg-green-500 h-2 rounded-full" style={{ width: '12.5%' }} />
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions Buttons (روابط حقيقية) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Link to={ROUTES.publish} className="card-feature hover:shadow-lg transition-all text-left block">
          <Plus className="w-8 h-8 text-primary mb-3" />
          <h3 className="font-semibold text-gray-900 mb-1">Publier une offre</h3>
          <p className="text-sm text-gray-600">Créer une nouvelle opportunité</p>
        </Link>

        <Link to={ROUTES.candidates} className="card-feature hover:shadow-lg transition-all text-left block">
          <Users className="w-8 h-8 text-blue-500 mb-3" />
          <h3 className="font-semibold text-gray-900 mb-1">Gérer candidats</h3>
          <p className="text-sm text-gray-600">Examiner les candidatures</p>
        </Link>

        <Link to={ROUTES.schedule} className="card-feature hover:shadow-lg transition-all text-left block">
          <Calendar className="w-8 h-8 text-green-500 mb-3" />
          <h3 className="font-semibold text-gray-900 mb-1">Planifier entretien</h3>
          <p className="text-sm text-gray-600">Organiser des rencontres</p>
        </Link>

        <Link to={ROUTES.pricing} className="card-feature hover:shadow-lg transition-all text-left block">
          <DollarSign className="w-8 h-8 text-orange-500 mb-3" />
          <h3 className="font-semibold text-gray-900 mb-1">Nos tarifs</h3>
          <p className="text-sm text-gray-600">Voir les plans disponibles</p>
        </Link>
      </div>
    </div>
  );

  const renderOffers = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-900">Mes offres d'emploi</h2>
        <button
          onClick={() => navigate(ROUTES.publish)}
          className="inline-flex items-center bg-primary text-white px-4 py-2 rounded-lg hover:bg-primary/90 transition-colors"
        >
          <Plus className="w-5 h-5 mr-2" />
          Nouvelle offre
        </button>
      </div>

      <div className="space-y-4">
        {offers.map((offer) => (
          <div key={offer.id} className="card-feature">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-2">
                  <h3 className="font-semibold text-gray-900">{offer.title}</h3>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusClass(offer.status)}`}>
                    {getStatusText(offer.status)}
                  </span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-gray-600">
                  <div className="flex items-center">
                    <Users className="w-4 h-4 mr-2" />
                    {offer.applications} candidatures
                  </div>
                  <div className="flex items-center">
                    <BarChart3 className="w-4 h-4 mr-2" />
                    {offer.views} vues
                  </div>
                  <div className="flex items-center">
                    <Calendar className="w-4 h-4 mr-2" />
                    Créée le {formatDate(new Date(offer.created))}
                  </div>
                </div>
              </div>
              <div className="flex space-x-2">
                <button className="text-primary hover:text-primary/80 text-sm font-medium">Modifier</button>
                <button className="text-gray-500 hover:text-gray-700 text-sm font-medium">Statistiques</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderApplications = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-900">Candidatures reçues</h2>
        <span className="text-gray-600">{applications.length} candidatures</span>
      </div>

      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Candidat</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Offre</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {applications.map((app) => (
                <tr key={app.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center mr-3">
                        <Users className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <div className="text-sm font-medium text-gray-900">{app.candidate}</div>
                        <div className="text-sm text-gray-500">{app.cv}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{app.offer}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{formatDate(new Date(app.appliedDate))}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusClass(app.status)}`}>
                      {getStatusText(app.status)}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                    <button className="text-primary hover:text-primary/80">Voir CV</button>
                    <button className="text-green-600 hover:text-green-800">Retenir</button>
                    <button className="text-red-600 hover:text-red-800">Refuser</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  // ====== UI ======
  return (
    <div className="min-h-screen bg-slate-50">
      {/* Top Navigation */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between h-16">
          <div className="flex items-center gap-3">
            {/* زر المينو للموبايل */}
            <button
              className="inline-flex lg:hidden items-center justify-center rounded-lg border px-2.5 py-2"
              aria-label="Ouvrir le menu"
              onClick={() => setSidebarOpen(true)}
            >
              <Menu className="w-5 h-5" />
            </button>

            <Building className="w-7 h-7 text-slate-600" />
            <div>
              <h1 className="text-lg font-semibold text-slate-900">Enterprise Portal</h1>
              <p className="text-sm text-slate-500">{companyProfile?.companyName || user?.name}</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Notifications */}
            <Popover>
              <PopoverTrigger asChild>
                <button className="relative p-2 text-slate-400 hover:text-slate-600 transition-colors">
                  <Bell className="w-5 h-5" />
                  {notifications.filter((n) => n.unread).length > 0 && (
                    <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
                  )}
                </button>
              </PopoverTrigger>
              <PopoverContent className="w-80 p-0 bg-white border border-slate-200 shadow-lg" align="end">
                <div className="p-4 border-b border-slate-200">
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold text-slate-900">Notifications</h3>
                    <Badge variant="secondary" className="text-xs">
                      {notifications.filter((n) => n.unread).length} nouveau(x)
                    </Badge>
                  </div>
                </div>
                <div className="max-h-80 overflow-y-auto">
                  {notifications.map((notification) => (
                    <div
                      key={notification.id}
                      className="p-4 border-b border-slate-100 hover:bg-slate-50 flex items-start space-x-3"
                    >
                      <div
                        className={`w-2 h-2 rounded-full mt-2 ${
                          notification.type === 'application'
                            ? 'bg-blue-500'
                            : notification.type === 'warning'
                            ? 'bg-yellow-500'
                            : notification.type === 'success'
                            ? 'bg-green-500'
                            : 'bg-slate-500'
                        }`}
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <p className="text-sm font-medium text-slate-900 truncate">{notification.title}</p>
                          <span className="text-xs text-slate-500">{formatRelativeTime(new Date())}</span>
                        </div>
                        <p className="text-sm text-slate-600 mt-1 line-clamp-2">{notification.message}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="p-3 border-t border-slate-200">
                  <button className="w-full text-center text-sm text-primary hover:text-primary/80 font-medium">
                    Voir toutes les notifications
                  </button>
                </div>
              </PopoverContent>
            </Popover>

            {/* Messages Dialog */}
            <Dialog open={isMessagesOpen} onOpenChange={setIsMessagesOpen}>
              <DialogTrigger asChild>
                <button className="relative p-2 text-slate-400 hover:text-slate-600 transition-colors">
                  <MessageSquare className="w-5 h-5" />
                  {messages.filter((m) => m.unread).length > 0 && (
                    <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
                  )}
                </button>
              </DialogTrigger>
              <DialogContent className="max-w-[95vw] sm:max-w-4xl h-[600px] p-0">
                <div className="flex h-full">
                  {/* Messages List */}
                  <div className="hidden sm:block w-1/3 border-r border-slate-200 bg-slate-50">
                    <DialogHeader className="p-4 border-b border-slate-200 bg-white">
                      <DialogTitle className="flex items-center justify-between">
                        <span>Messages</span>
                        <Badge variant="secondary" className="text-xs">
                          {messages.filter((m) => m.unread).length} nouveau(x)
                        </Badge>
                      </DialogTitle>
                    </DialogHeader>
                    <div className="overflow-y-auto h-full pb-16">
                      {messages.map((message) => (
                        <div key={message.id} className="p-4 border-b border-slate-200 hover:bg-slate-50 flex items-start space-x-3">
                          <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center text-primary font-semibold text-sm">
                            {message.avatar}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between">
                              <p className="text-sm font-medium text-slate-900 truncate">{message.sender}</p>
                              <span className="text-xs text-slate-500">{message.time}</span>
                            </div>
                            <p className="text-sm font-medium text-slate-700 truncate mt-1">{message.subject}</p>
                            <p className="text-xs text-slate-600 mt-1 line-clamp-2">{message.message}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Message Detail */}
                  <div className="flex-1 flex flex-col">
                    <div className="p-4 border-b border-slate-200 bg-white">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center text-primary font-semibold">
                            AB
                          </div>
                          <div>
                            <p className="font-semibold text-slate-900">Ahmed Benali</p>
                            <p className="text-sm text-slate-600">Question sur le poste Frontend</p>
                          </div>
                        </div>
                        <div className="hidden sm:flex items-center space-x-2">
                          <Button variant="outline" size="sm">
                            <Phone className="w-4 h-4 mr-2" />
                            Appeler
                          </Button>
                          <Button variant="outline" size="sm">
                            <Video className="w-4 h-4 mr-2" />
                            Visio
                          </Button>
                        </div>
                      </div>
                    </div>

                    <div className="flex-1 p-4 bg-slate-50">
                      <div className="bg-white rounded-lg p-4 shadow-sm">
                        <p className="text-slate-800 leading-relaxed">
                          Bonjour,
                          <br /><br />
                          J&apos;aimerais en savoir plus sur les technologies utilisées dans votre équipe frontend.
                          Pourriez-vous me préciser si vous utilisez React avec TypeScript ?
                          Et quels sont les outils de build et de testing en place ?
                          <br /><br />
                          Je reste disponible pour un entretien cette semaine.
                          <br /><br />
                          Cordialement,
                          <br />
                          Ahmed Benali
                        </p>
                      </div>
                    </div>

                    <div className="p-4 border-t border-slate-200 bg-white">
                      <div className="flex items-center space-x-2">
                        <input
                          type="text"
                          placeholder="Tapez votre réponse..."
                          className="flex-1 px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20"
                        />
                        <Button size="sm">
                          <Mail className="w-4 h-4 mr-2" />
                          Envoyer
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </DialogContent>
            </Dialog>

            {/* Settings */}
            <Popover open={isSettingsOpen} onOpenChange={setIsSettingsOpen}>
              <PopoverTrigger asChild>
                <button className="p-2 text-slate-400 hover:text-slate-600 transition-colors">
                  <Settings className="w-5 h-5" />
                </button>
              </PopoverTrigger>
              <PopoverContent className="w-64 p-0 bg-white border border-slate-200 shadow-lg" align="end">
                <div className="p-4 border-b border-slate-200">
                  <h3 className="font-semibold text-slate-900">Paramètres</h3>
                  <p className="text-sm text-slate-600 mt-1">{companyProfile?.companyName || user?.name}</p>
                </div>
                <div className="py-2">
                  <button onClick={() => navigate('/company-profile')} className="w-full px-4 py-2 text-left text-sm text-slate-700 hover:bg-slate-50 flex items-center space-x-3">
                    <UserCircle className="w-4 h-4" />
                    <span>Profil entreprise</span>
                  </button>
                  <button onClick={() => navigate(ROUTES.offers)} className="w-full px-4 py-2 text-left text-sm text-slate-700 hover:bg-slate-50 flex items-center space-x-3">
                    <Briefcase className="w-4 h-4" />
                    <span>Gestion des offres</span>
                  </button>
                  <button onClick={() => navigate('/notification-center')} className="w-full px-4 py-2 text-left text-sm text-slate-700 hover:bg-slate-50 flex items-center space-x-3">
                    <Bell className="w-4 h-4" />
                    <span>Notifications</span>
                  </button>
                  <button onClick={() => navigate('/user-preferences')} className="w-full px-4 py-2 text-left text-sm text-slate-700 hover:bg-slate-50 flex items-center space-x-3">
                    <Settings className="w-4 h-4" />
                    <span>Préférences</span>
                  </button>
                </div>
                <div className="border-t border-slate-200 py-2">
                  <button onClick={() => navigate('/login')} className="w-full px-4 py-2 text-left text-sm text-red-600 hover:bg-red-50">
                    Déconnexion
                  </button>
                </div>
              </PopoverContent>
            </Popover>
          </div>
        </div>
      </div>

      {/* Sidebar + Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex gap-6">
          {/* Desktop Sidebar */}
          <div className="hidden lg:block w-64 flex-shrink-0">
            <div className="bg-white rounded-lg border border-slate-200 p-4">
              <SidebarNav
                activeTab={activeTab}
                setActiveTab={setActiveTab}
                openMessages={() => setIsMessagesOpen(true)}
                navigate={navigate}
              />
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1">
            <div className="bg-white rounded-lg border border-slate-200">
              <div className="p-6">
                {activeTab === 'overview' && renderOverview()}
                {activeTab === 'offers' && renderOffers()}
                {activeTab === 'applications' && renderApplications()}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Sidebar */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true">
          <div className="absolute inset-0 bg-black/40" onClick={() => setSidebarOpen(false)} />
          <div className="absolute inset-y-0 left-0 w-80 max-w-[85vw] bg-white border-r shadow-xl p-4 flex flex-col">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Building className="w-6 h-6" />
                <span className="font-semibold">Menu</span>
              </div>
              <button
                className="inline-flex items-center justify-center rounded-lg border px-2.5 py-2"
                aria-label="Fermer le menu"
                onClick={() => setSidebarOpen(false)}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto">
              <SidebarNav
                activeTab={activeTab}
                setActiveTab={(id) => {
                  setActiveTab(id);
                  setSidebarOpen(false);
                }}
                openMessages={() => {
                  setSidebarOpen(false);
                  setIsMessagesOpen(true);
                }}
                navigate={navigate}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

/** Sidebar Nav مستخرج لإعادة الاستعمال في الديسكتوب وDrawer */
function SidebarNav({ activeTab, setActiveTab, openMessages, navigate }) {
  const tabs = [
    { id: 'overview', label: "Vue d'ensemble", icon: BarChart3 },
    { id: 'offers', label: 'Mes offres', icon: TrendingUp },
    { id: 'applications', label: 'Candidatures', icon: Users },
  ];

  return (
    <>
      <nav className="space-y-2">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => {
              if (tab.id === 'overview') setActiveTab(tab.id);
              else if (tab.id === 'offers') navigate(ROUTES.offers);
              else if (tab.id === 'applications') navigate(ROUTES.apps);
            }}
            className={`w-full flex items-center space-x-3 px-3 py-2 text-left rounded-lg font-medium text-sm transition-colors ${
              activeTab === tab.id ? 'bg-blue-50 text-blue-700 border border-blue-200' : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
            }`}
          >
            <tab.icon className="w-5 h-5" />
            <span>{tab.label}</span>
          </button>
        ))}
      </nav>

      <div className="mt-6 pt-6 border-t border-slate-200">
        <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">Actions rapides</h3>
        <div className="space-y-2">
          <button
            type="button"
            onClick={() => navigate(ROUTES.publish)}
            className="w-full flex items-center space-x-3 px-3 py-2 text-left text-sm text-slate-600 hover:bg-slate-50 rounded-lg"
          >
            <Plus className="w-4 h-4" />
            <span>Nouvelle offre</span>
          </button>
          <button
            type="button"
            onClick={() => navigate(ROUTES.schedule)}
            className="w-full flex items-center space-x-3 px-3 py-2 text-left text-sm text-slate-600 hover:bg-slate-50 rounded-lg"
          >
            <Calendar className="w-4 h-4" />
            <span>Planifier entretien</span>
          </button>
          <button
            type="button"
            onClick={openMessages}
            className="w-full flex items-center space-x-3 px-3 py-2 text-left text-sm text-slate-600 hover:bg-slate-50 rounded-lg"
          >
            <MessageSquare className="w-4 h-4" />
            <span>Messages</span>
          </button>
        </div>
      </div>
    </>
  );
}

export default CompanyDashboard;
