// src/pages/Dashboard.jsx
import { useEffect, useMemo, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  FileText, CheckCircle, XCircle, Clock, Upload, User, Mail, GraduationCap,
  BookOpen, Star, Briefcase, TrendingUp, Search, Filter
} from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import api from '../lib/api';
// استعمل المسار النسبي إلى الكمبونونت ديالك
import StudentHeaderActions from '../components/StudentHeaderActions';

// نبني BASE URL مطلق من الـ .env
const API_BASE = (import.meta.env.VITE_API_URL || 'http://localhost:4000').replace(/\/$/, '');

const statusIcon = (s) =>
  s === 'accepted' ? <CheckCircle className="w-5 h-5 text-green-500" /> :
  s === 'rejected' ? <XCircle className="w-5 h-5 text-red-500" /> :
  <Clock className="w-5 h-5 text-yellow-500" />;

const statusText = (s) =>
  s === 'accepted' ? 'Acceptée' : s === 'rejected' ? 'Refusée' : 'En attente';

const statusChip = (s) =>
  s === 'accepted' ? 'bg-green-100 text-green-800' :
  s === 'rejected' ? 'bg-red-100 text-red-800' :
  'bg-yellow-100 text-yellow-800';

export default function Dashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [activeTab, setActiveTab] = useState('overview');

  // البيانات الفعلية
  const [apps, setApps] = useState([]);         // candidatures de l'étudiant
  const [loadingApps, setLoadingApps] = useState(true);

  const [profile, setProfile] = useState(null); // Student profile
  const [savingProfile, setSavingProfile] = useState(false);

  // رفع الـ CV
  const fileRef = useRef(null);
  const [uploadingCv, setUploadingCv] = useState(false);

  // قراءة التاب من كويري سترينغ
  useEffect(() => {
    const q = new URLSearchParams(location.search);
    const tab = q.get('tab');
    const allowed = ['overview', 'applications', 'opportunities', 'profile'];
    if (tab && allowed.includes(tab)) setActiveTab(tab);
  }, [location.search]);

  // جلب البيانات
  useEffect(() => {
    // بروفايل
    const loadProfile = async () => {
      try {
        const { data } = await api.get('/profile');
        setProfile(data?.profile || null);
      } catch {
        setProfile(null);
      }
    };

    // candidatures ديال الطالب
    const loadApps = async () => {
      setLoadingApps(true);
      try {
        const { data } = await api.get('/applications/mine');
        // API راجع items أو مصفوفة مباشرة
        const items = Array.isArray(data) ? data : (data.items || []);
        setApps(items);
      } finally {
        setLoadingApps(false);
      }
    };

    loadProfile();
    loadApps();
  }, []);

  // إحصائيات من البيانات الفعلية
  const stats = useMemo(() => {
    const total = apps.length;
    const accepted = apps.filter(a => a.status === 'accepted').length;
    const pending  = apps.filter(a => a.status === 'pending').length;
    const rejected = apps.filter(a => a.status === 'rejected').length;
    return [
      { label: 'Candidatures envoyées', value: total, icon: FileText, color: 'bg-blue-500' },
      { label: 'Acceptées', value: accepted, icon: CheckCircle, color: 'bg-green-500' },
      { label: 'En attente', value: pending, icon: Clock, color: 'bg-yellow-500' },
      { label: 'Refusées', value: rejected, icon: XCircle, color: 'bg-red-500' },
    ];
  }, [apps]);

  // رابط مطلق للـ CV
  const cvHref = useMemo(() => {
    if (!profile?.cvUrl) return null;
    if (/^https?:\/\//i.test(profile.cvUrl)) return profile.cvUrl; // راه مطلق
    // نخيط BASE + المسار الراجِع من الباك (/uploads/...)
    return `${API_BASE}${profile.cvUrl.startsWith('/') ? '' : '/'}${profile.cvUrl}`;
  }, [profile?.cvUrl]);

  // حفظ الحقول الأساسية فالبروفايل
  const saveProfile = async () => {
    if (!profile) return;
    setSavingProfile(true);
    try {
      const payload = {
        firstName: profile.firstName || '',
        lastName:  profile.lastName  || '',
        university: profile.university || '',
        fieldOfStudy: profile.fieldOfStudy || '',
        cvUrl: profile.cvUrl || undefined,
      };
      await api.put('/profile', payload);
    } finally {
      setSavingProfile(false);
    }
  };

  // رفع CV
  const onPickCv = () => fileRef.current?.click();

  const onFileChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingCv(true);
    try {
      const fd = new FormData();
      fd.append('cv', file);
      const { data } = await api.post('/profile/upload-cv', fd, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      // نحدّث الرابط فالبروفايل
      setProfile(p => ({ ...(p || {}), cvUrl: data?.cvUrl }));
    } catch (err) {
      alert(err?.response?.data?.message || 'Erreur lors du téléchargement du CV');
    } finally {
      setUploadingCv(false);
      e.target.value = '';
    }
  };

  // **** Sections ****

  const renderOverview = () => (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-emerald-400 via-emerald-500 to-teal-500 rounded-2xl p-6 text-white relative overflow-hidden">
        <div className="relative z-10">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold mb-2">Ton parcours continue ! 🚀</h2>
              <p className="text-emerald-100 mb-4">Découvre de nouvelles opportunités qui matchent avec tes ambitions</p>
              <button
                onClick={() => navigate('/opportunities')}
                className="bg-white text-emerald-600 px-6 py-2 rounded-lg font-medium hover:bg-gray-100 transition-colors"
              >
                Découvrir des opportunités
              </button>
            </div>
            <div className="bg-emerald-400/20 rounded-lg p-3 inline-block">
              <TrendingUp className="w-8 h-8 text-white" />
            </div>
          </div>
        </div>
        <div className="absolute top-0 right-0 w-32 h-32 bg-teal-400/20 rounded-full -translate-y-16 translate-x-16" />
        <div className="absolute bottom-0 left-0 w-24 h-24 bg-emerald-300/20 rounded-full translate-y-12 -translate-x-12" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s) => (
          <div key={s.label} className="card-feature">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">{s.label}</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">{s.value}</p>
              </div>
              <div className={`w-12 h-12 ${s.color} rounded-xl flex items-center justify-center`}>
                <s.icon className="w-6 h-6 text-white" />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="card-premium">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Candidatures récentes</h3>
        <div className="space-y-4">
          {(apps || []).slice(0, 3).map((a) => (
            <div key={a._id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div className="flex items-center space-x-4">
                {statusIcon(a.status)}
                <div>
                  <h4 className="font-medium text-gray-900">{a.opportunity?.title || '—'}</h4>
                  <p className="text-sm text-gray-600">
                    {a.opportunity?.companyName || '—'} • {a.opportunity?.location || '—'}
                  </p>
                </div>
              </div>
              <span className={`px-3 py-1 rounded-full text-xs font-medium ${statusChip(a.status)}`}>
                {statusText(a.status)}
              </span>
            </div>
          ))}
        </div>
        <button
          onClick={() => setActiveTab('applications')}
          className="mt-4 text-primary hover:text-primary/80 text-sm font-medium"
        >
          Voir toutes les candidatures →
        </button>
      </div>
    </div>
  );

  const renderApplications = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-900">Mes candidatures</h2>
        <span className="text-gray-600">{loadingApps ? 'Chargement…' : `${apps.length} candidatures`}</span>
      </div>

      <div className="space-y-4">
        {(apps || []).map((a) => (
          <div key={a._id} className="card-feature">
            <div className="flex items-start justify-between">
              <div className="flex items-start space-x-4">
                {statusIcon(a.status)}
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900 mb-1">
                    {a.opportunity?.title || '—'}
                  </h3>
                  <p className="text-gray-600 mb-2">
                    {a.opportunity?.companyName || '—'}
                  </p>
                  <div className="flex items-center space-x-4 text-sm text-gray-500">
                    <span>📍 {a.opportunity?.location || '—'}</span>
                    <span>📅 {new Date(a.createdAt).toLocaleDateString('fr-FR')}</span>
                  </div>
                </div>
              </div>
              <span className={`px-3 py-1 rounded-full text-xs font-medium ${statusChip(a.status)}`}>
                {statusText(a.status)}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderProfile = () => (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-900">Mon profil</h2>

      {/* Info perso */}
      <div className="card-premium">
        <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
          <User className="w-5 h-5 mr-2 text-primary" />
          Informations personnelles
        </h3>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Prénom</label>
            <input
              type="text"
              value={profile?.firstName || ''}
              onChange={(e) => setProfile(p => ({ ...(p || {}), firstName: e.target.value }))}
              className="w-full px-4 py-3 border border-gray-200 rounded-lg"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Nom</label>
            <input
              type="text"
              value={profile?.lastName || ''}
              onChange={(e) => setProfile(p => ({ ...(p || {}), lastName: e.target.value }))}
              className="w-full px-4 py-3 border border-gray-200 rounded-lg"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="email"
                value={user?.email || ''}
                className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-lg bg-gray-50"
                readOnly
              />
            </div>
          </div>
        </div>
      </div>

      {/* Formation */}
      <div className="card-premium">
        <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
          <GraduationCap className="w-5 h-5 mr-2 text-primary" />
          Formation académique
        </h3>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Université</label>
            <input
              type="text"
              value={profile?.university || ''}
              onChange={(e) => setProfile(p => ({ ...(p || {}), university: e.target.value }))}
              className="w-full px-4 py-3 border border-gray-200 rounded-lg"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Domaine d'étude</label>
            <div className="relative">
              <BookOpen className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                value={profile?.fieldOfStudy || ''}
                onChange={(e) => setProfile(p => ({ ...(p || {}), fieldOfStudy: e.target.value }))}
                className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-lg"
              />
            </div>
          </div>
        </div>
      </div>

      {/* CV */}
      <div className="card-premium">
        <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
          <FileText className="w-5 h-5 mr-2 text-primary" />
          Curriculum Vitae
        </h3>

        <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
          <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-600 mb-2">Glissez votre CV ici ou cliquez pour sélectionner</p>
          <p className="text-sm text-gray-500">Formats acceptés: PDF, DOC, DOCX (max 5MB)</p>

          <div className="mt-4 flex items-center justify-center gap-4">
            <button
              onClick={onPickCv}
              disabled={uploadingCv}
              className="bg-primary hover:bg-primary/90 text-white px-6 py-2 rounded-lg font-medium transition-colors disabled:opacity-50"
            >
              {uploadingCv ? 'Téléchargement…' : 'Télécharger mon CV'}
            </button>

            {cvHref && (
              <button
                type="button"
                onClick={() => window.open(cvHref, '_blank', 'noopener')}
                className="text-emerald-600 hover:text-emerald-700 font-medium"
              >
                Voir mon CV
              </button>
            )}
          </div>

          <input
            ref={fileRef}
            onChange={onFileChange}
            type="file"
            accept=".pdf,.doc,.docx"
            className="hidden"
          />
        </div>
      </div>

      <div className="flex justify-end">
        <button
          onClick={saveProfile}
          disabled={savingProfile}
          className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-2 rounded-lg font-semibold disabled:opacity-50"
        >
          {savingProfile ? 'Enregistrement…' : 'Enregistrer'}
        </button>
      </div>
    </div>
  );

  const renderOpportunities = () => {
    // أمثلة بسيطة (يمكنك ربطها لاحقاً بالباك)
    const recommended = [
      { title: 'Stagiaire Frontend React', company: 'DevCorp', match: 92, location: 'Casablanca', type: 'Stage' },
      { title: 'Assistant Data Analyst', company: 'DataLab', match: 87, location: 'Rabat', type: 'Stage' },
      { title: 'Junior QA Tester', company: 'QualityPlus', match: 81, location: 'Marrakech', type: 'CDD' },
    ];
    const all = [
      { title: 'Stagiaire Marketing Digital', company: 'MarketPro', location: 'Casablanca', type: 'Stage', posted: '2 jours', applicants: 15 },
      { title: 'Développeur Full Stack', company: 'DevCorp', location: 'Rabat', type: 'CDI', posted: '1 semaine', applicants: 23 },
      { title: 'Assistant Commercial', company: 'SalesCorp', location: 'Marrakech', type: 'Stage', posted: '3 jours', applicants: 8 },
    ];

    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold text-gray-900">Opportunités recommandées</h2>
          <div className="flex items-center space-x-3">
            <button className="flex items-center space-x-2 px-4 py-2 text-sm border border-gray-200 rounded-lg hover:bg-gray-50">
              <Filter className="w-4 h-4" />
              <span>Filtres</span>
            </button>
            <button className="flex items-center space-x-2 px-4 py-2 text-sm bg-emerald-500 text-white rounded-lg hover:bg-emerald-600">
              <Search className="w-4 h-4" />
              <span>Rechercher</span>
            </button>
          </div>
        </div>

        <div className="bg-gradient-to-r from-emerald-50 to-teal-50 rounded-xl p-6 border border-emerald-100">
          <div className="flex items-center space-x-2 mb-4">
            <Star className="w-5 h-5 text-emerald-600" />
            <h3 className="font-semibold text-emerald-900">Recommandé pour vous</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {recommended.map((job, i) => (
              <div key={i} className="bg-white rounded-lg p-4 shadow-sm border border-emerald-100">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <h4 className="font-semibold text-gray-900 mb-1">{job.title}</h4>
                    <p className="text-sm text-gray-600">{job.company} • {job.location}</p>
                  </div>
                  <div className="flex items-center space-x-1 text-emerald-600">
                    <Star className="w-4 h-4 fill-current" />
                    <span className="text-sm font-medium">{job.match}%</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="px-2 py-1 bg-emerald-100 text-emerald-800 text-xs rounded-full">{job.type}</span>
                  <button className="text-emerald-600 hover:text-emerald-700 text-sm font-medium">Voir l’annonce</button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          {all.map((job, i) => (
            <div key={i} className="bg-white rounded-lg p-6 border border-gray-200 hover:shadow-sm transition-shadow flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-2">
                  <h3 className="font-semibold text-gray-900">{job.title}</h3>
                  <span className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full">{job.type}</span>
                </div>
                <p className="text-gray-600 mb-3">{job.company}</p>
                <div className="flex items-center space-x-4 text-sm text-gray-500">
                  <span>📍 {job.location}</span>
                  <span>📅 Publié il y a {job.posted}</span>
                  <span>👥 {job.applicants} candidats</span>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <button className="p-2 text-gray-400 hover:text-gray-600">
                  <Star className="w-5 h-5" />
                </button>
                <button className="bg-emerald-500 hover:bg-emerald-600 text-white px-4 py-2 rounded-lg text-sm font-medium">
                  Postuler
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  // Tabs
  const tabs = [
    { id: 'overview', label: 'Accueil', icon: FileText },
    { id: 'applications', label: 'Candidatures', icon: Briefcase },
    { id: 'opportunities', label: 'Opportunités', icon: Star },
    { id: 'profile', label: 'Profil', icon: User },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-teal-50">
      {/* Top Bar */}
      <div className="bg-white border-b border-emerald-100 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:flex items-center justify-between h-16">
          <div className="flex items-center space-x-4">
            <div className="w-10 h-10 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full flex items-center justify-center">
              <GraduationCap className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-lg font-semibold text-gray-900">
                Hey, {user?.type === 'student' && profile ? profile.firstName : user?.name}! 👋
              </h1>
              <p className="text-sm text-gray-500">Prêt à booster ta carrière ?</p>
            </div>
          </div>

          <StudentHeaderActions />
        </div>
      </div>

      {/* Tabs + Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="mb-6">
          <div className="bg-white rounded-2xl shadow-lg border border-emerald-100 p-2">
            <nav className="flex space-x-1">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex-1 flex items-center justify-center space-x-2 py-3 px-4 rounded-xl font-medium text-sm transition-all ${
                    activeTab === tab.id
                      ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-lg'
                      : 'text-gray-600 hover:bg-emerald-50 hover:text-emerald-700'
                  }`}
                >
                  <tab.icon className="w-5 h-5" />
                  <span className="hidden sm:inline">{tab.label}</span>
                </button>
              ))}
            </nav>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-lg border border-emerald-100">
          <div className="p-6">
            {activeTab === 'overview' && renderOverview()}
            {activeTab === 'applications' && renderApplications()}
            {activeTab === 'opportunities' && renderOpportunities()}
            {activeTab === 'profile' && renderProfile()}
          </div>
        </div>
      </div>
    </div>
  );
}
