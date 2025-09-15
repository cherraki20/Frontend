import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Plus, Search, Filter, MoreVertical, Users, BarChart3, Calendar,
  MapPin, Clock, Edit, Trash2, Eye, ArrowLeft, Play, Pause, StopCircle,
} from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Popover, PopoverContent, PopoverTrigger } from '../components/ui/popover';
import api from '../lib/api';

// تحويل نوع العقد من الباك إلى اللّي كيبان فـ UI
const typeLabel = (t) =>
  t === 'job' ? 'CDI' :
  t === 'internship' ? 'Stage' :
  t === 'apprenticeship' ? 'Alternance' :
  t === 'fixed_term' ? 'CDD' :
  t === 'part_time' ? 'Temps partiel' : (t || '—');

const fmtDate = (d) => d ? new Date(d).toLocaleDateString('fr-FR') : null;

const getStatusColor = (status) => {
  switch (status) {
    case 'active': return 'bg-green-100 text-green-800';
    case 'paused': return 'bg-yellow-100 text-yellow-800';
    case 'closed': return 'bg-gray-100 text-gray-800';
    case 'draft':  return 'bg-blue-100 text-blue-800';
    default:       return 'bg-gray-100 text-gray-800';
  }
};

const getStatusText = (status) => {
  switch (status) {
    case 'active': return 'Active';
    case 'paused': return 'En pause';
    case 'closed': return 'Fermée';
    case 'draft':  return 'Brouillon';
    default:       return status;
  }
};

const JobManagement = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [jobOffers, setJobOffers] = useState([]);    // 👈 بيانات من الباك
  const [appsByOpp, setAppsByOpp] = useState({});   // 👈 عدد الترشيحات لكل عرض
  const [loading, setLoading] = useState(true);

  // جلب العروض ديال الشركة
  const loadOffers = async () => {
    setLoading(true);
    try {
      const { data } = await api.get('/opportunities/mine');
      const raw = data.items || data || [];
      setJobOffers(raw.map((o) => ({
        id: o._id,
        title: o.title,
        status: o.isActive ? 'active' : 'closed', // الباك فيه isActive فقط
        location: o.location || '—',
        type: typeLabel(o.type),
        salary: o.salaryText || ((o.salaryMin || o.salaryMax) ? `${o.salaryMin || 0}-${o.salaryMax || 0} MAD` : '—'),
        applications: 0, // يتعمّر من appsByOpp تحت
        views: 0,       // ماعندناش tracking فالباك
        published: fmtDate(o.createdAt),
        expires: fmtDate(o.deadline),
        description: o.description || '',
        _raw: o,
      })));
    } finally {
      setLoading(false);
    }
  };

  // جلب الترشيحات باش نحسبو العدد لكل عرض
  const loadApps = async () => {
    try {
      const { data } = await api.get('/applications/for-company');
      const arr = data.items || data || [];
      const map = {};
      for (const a of arr) {
        const oppId = typeof a.opportunity === 'object' ? a.opportunity?._id : a.opportunity;
        if (oppId) map[oppId] = (map[oppId] || 0) + 1;
      }
      setAppsByOpp(map);
    } catch (_) {}
  };

  useEffect(() => { loadOffers(); loadApps(); }, []);

  // حقن عدد الترشيحات فالعروض
  const enrichedOffers = useMemo(() => {
    return jobOffers.map((o) => ({ ...o, applications: appsByOpp[o._raw?._id] || 0 }));
  }, [jobOffers, appsByOpp]);

  const filteredOffers = useMemo(() => {
    const term = searchTerm.toLowerCase();
    return enrichedOffers.filter((offer) => {
      const matchesSearch = offer.title.toLowerCase().includes(term);
      const matchesStatus = statusFilter === 'all' || offer.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [enrichedOffers, searchTerm, statusFilter]);

  const handleStatusChange = async (offerId, newStatus) => {
    // كنستعمل isActive فقط: active => true, paused/closed => false
    const isActive = newStatus === 'active';
    try {
      await api.patch(`/opportunities/${offerId}`, { isActive });
      setJobOffers((prev) =>
        prev.map((o) => (o.id === offerId ? { ...o, status: newStatus } : o))
      );
    } catch (e) {
      alert(e?.response?.data?.message || "Erreur lors de la mise à jour");
    }
  };

  const handleDeleteOffer = async (offerId) => {
    if (!confirm("Voulez-vous vraiment supprimer cette offre ?")) return;
    try {
      await api.delete(`/opportunities/${offerId}`);
      setJobOffers((prev) => prev.filter((o) => o.id !== offerId));
    } catch (e) {
      alert(e?.response?.data?.message || "Erreur lors de la suppression");
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:flex items-center justify-between h-16">
          <div className="flex items-center space-x-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigate('/dashboard')}
              className="text-slate-600 hover:text-slate-900"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Retour au dashboard
            </Button>
            <div className="h-6 w-px bg-slate-300" />
            <div>
              <h1 className="text-lg font-semibold text-slate-900">Gestion des Offres</h1>
              <p className="text-sm text-slate-600">Créez, modifiez et gérez vos offres d'emploi</p>
            </div>
          </div>

          <Button onClick={() => navigate('/publier-offre')} className="bg-primary hover:bg-primary/90">
            <Plus className="w-4 h-4 mr-2" />
            Nouvelle offre
          </Button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Filters and Search */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
            <input
              type="text"
              placeholder="Rechercher une offre..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
            />
          </div>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
          >
            <option value="all">Tous les statuts</option>
            <option value="active">Actives</option>
            <option value="paused">En pause</option>
            <option value="closed">Fermées</option>
            <option value="draft">Brouillons</option>
          </select>

          <Button variant="outline">
            <Filter className="w-4 h-4 mr-2" />
            Filtres
          </Button>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-600">Offres actives</p>
                <p className="text-2xl font-bold text-slate-900">
                  {enrichedOffers.filter((o) => o.status === 'active').length}
                </p>
              </div>
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <Play className="w-6 h-6 text-green-600" />
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-600">Total candidatures</p>
                <p className="text-2xl font-bold text-slate-900">
                  {enrichedOffers.reduce((sum, offer) => sum + (offer.applications || 0), 0)}
                </p>
              </div>
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <Users className="w-6 h-6 text-blue-600" />
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-600">Total vues</p>
                <p className="text-2xl font-bold text-slate-900">
                  {enrichedOffers.reduce((sum, offer) => sum + (offer.views || 0), 0)}
                </p>
              </div>
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                <Eye className="w-6 h-6 text-purple-600" />
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-600">Taux moyen</p>
                <p className="text-2xl font-bold text-slate-900">8.2%</p>
              </div>
              <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                <BarChart3 className="w-6 h-6 text-orange-600" />
              </div>
            </div>
          </Card>
        </div>

        {/* Job Offers List */}
        <div className="space-y-4">
          {filteredOffers.map((offer) => (
            <Card key={offer.id} className="p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-start justify-between">
                {/* Left: info */}
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-3">
                    <h3 className="text-lg font-semibold text-slate-900">{offer.title}</h3>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(offer.status)}`}>
                      {getStatusText(offer.status)}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 text-sm text-slate-600 mb-4">
                    <div className="flex items-center">
                      <MapPin className="w-4 h-4 mr-2" />
                      {offer.location}
                    </div>
                    <div className="flex items-center">
                      <Clock className="w-4 h-4 mr-2" />
                      {offer.type}
                    </div>
                    <div className="flex items-center">
                      <Users className="w-4 h-4 mr-2" />
                      {offer.applications} candidatures
                    </div>
                    <div className="flex items-center">
                      <Eye className="w-4 h-4 mr-2" />
                      {offer.views} vues
                    </div>
                  </div>

                  <p className="text-slate-700 mb-4 line-clamp-2">{offer.description}</p>

                  <div className="flex items-center text-sm text-slate-500 space-x-4">
                    {offer.published && <span>Publiée le {offer.published}</span>}
                    {offer.expires && <span>Expire le {offer.expires}</span>}
                    <span className="font-medium text-slate-900">{offer.salary}</span>
                  </div>
                </div>

                {/* Right: actions */}
                <Popover>
                  <PopoverTrigger asChild>
                    <Button variant="ghost" size="sm">
                      <MoreVertical className="w-4 h-4" />
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-48 p-0" align="end">
                    <div className="py-2">
                      <button className="w-full px-4 py-2 text-left text-sm text-slate-700 hover:bg-slate-50 flex items-center"
                              onClick={() => navigate('/opportunities')}>
                        <Eye className="w-4 h-4 mr-3" />
                        Voir l'offre
                      </button>
                      <button className="w-full px-4 py-2 text-left text-sm text-slate-700 hover:bg-slate-50 flex items-center"
                              onClick={() => navigate('/publier-offre')}>
                        <Edit className="w-4 h-4 mr-3" />
                        Modifier
                      </button>
                      <button className="w-full px-4 py-2 text-left text-sm text-slate-700 hover:bg-slate-50 flex items-center">
                        <BarChart3 className="w-4 h-4 mr-3" />
                        Statistiques
                      </button>

                      <div className="border-t border-slate-200 my-1" />

                      {offer.status === 'active' && (
                        <button
                          onClick={() => handleStatusChange(offer.id, 'paused')}
                          className="w-full px-4 py-2 text-left text-sm text-slate-700 hover:bg-slate-50 flex items-center"
                        >
                          <Pause className="w-4 h-4 mr-3" />
                          Mettre en pause
                        </button>
                      )}

                      {offer.status === 'paused' && (
                        <button
                          onClick={() => handleStatusChange(offer.id, 'active')}
                          className="w-full px-4 py-2 text-left text-sm text-slate-700 hover:bg-slate-50 flex items-center"
                        >
                          <Play className="w-4 h-4 mr-3" />
                          Réactiver
                        </button>
                      )}

                      {offer.status !== 'closed' && (
                        <button
                          onClick={() => handleStatusChange(offer.id, 'closed')}
                          className="w-full px-4 py-2 text-left text-sm text-slate-700 hover:bg-slate-50 flex items-center"
                        >
                          <StopCircle className="w-4 h-4 mr-3" />
                          Fermer l'offre
                        </button>
                      )}

                      <div className="border-t border-slate-200 my-1" />

                      <button
                        onClick={() => handleDeleteOffer(offer.id)}
                        className="w-full px-4 py-2 text-left text-sm text-red-600 hover:bg-red-50 flex items-center"
                      >
                        <Trash2 className="w-4 h-4 mr-3" />
                        Supprimer
                      </button>
                    </div>
                  </PopoverContent>
                </Popover>
              </div>
            </Card>
          ))}

          {(!loading && filteredOffers.length === 0) && (
            <Card className="p-12 text-center">
              <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Search className="w-8 h-8 text-slate-400" />
              </div>
              <h3 className="text-lg font-semibold text-slate-900 mb-2">Aucune offre trouvée</h3>
              <p className="text-slate-600 mb-4">
                {searchTerm || statusFilter !== 'all'
                  ? 'Aucune offre ne correspond à vos critères de recherche.'
                  : "Vous n'avez pas encore créé d'offre d'emploi."}
              </p>
              {!searchTerm && statusFilter === 'all' && (
                <Button onClick={() => navigate('/publier-offre')}>
                  <Plus className="w-4 h-4 mr-2" />
                  Créer ma première offre
                </Button>
              )}
            </Card>
          )}
        </div>
      </div>
    </div>
  );
};

export default JobManagement;
