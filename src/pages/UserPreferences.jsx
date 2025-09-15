import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { usePreferences } from '../providers/PreferencesProvider';
import { useTheme } from '../providers/ThemeProvider';
import {
  ArrowLeft,
  Bell,
  Mail,
  Shield,
  Palette,
  Monitor,
  Moon,
  Sun,
  Save,
  Globe,
  Clock
} from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Switch } from '../components/ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { toast } from '../hooks/use-toast';
import { t } from '../lib/translations';

const UserPreferences = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { preferences = {}, updatePreference } = usePreferences();
  const { setTheme } = useTheme();
  const [isLoading, setIsLoading] = useState(false);

  // قيم افتراضية آمنة إذا ما كانتش موجودة
  const safePrefs = {
    emailNotifications: false,
    pushNotifications: false,
    applicationAlerts: false,
    offerExpiryAlerts: false,
    weeklyReports: false,
    marketingEmails: false,
    theme: 'system',
    language: 'fr',
    timezone: 'Europe/Paris',
    dateFormat: 'DD/MM/YYYY',
    profileVisibility: 'registered',
    showEmail: false,
    showPhone: false,
    dataAnalytics: true,
    defaultView: 'overview',
    showStatistics: true,
    autoRefresh: false,
    compactMode: false,
    ...preferences
  };

  const handlePreferenceChange = (key, value) => {
    // مرّر المفتاح والقيمة (كان ناقص value)
    updatePreference(key, value);
    // طبّق الثيم مباشرة
    if (key === 'theme') {
      setTheme(value);
    }
  };

  const handleSave = async () => {
    setIsLoading(true);
    try {
      // هنا تربط بالباك‌اند لاحقًا؛ مؤقتًا ننتظر ثانية
      await new Promise((resolve) => setTimeout(resolve, 1000));
      toast({
        title: t('preferences.save_title', safePrefs.language) || 'Préférences enregistrées',
        description: t('preferences.save_success', safePrefs.language) || 'Vos préférences ont été mises à jour.'
      });
    } catch (error) {
      toast({
        title: t('preferences.save_error', safePrefs.language) || 'Erreur',
        description: t('preferences.save_error_desc', safePrefs.language) || "Impossible de sauvegarder les préférences.",
        variant: 'destructive'
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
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
                <h1 className="text-lg font-semibold text-slate-900">
                  {t('preferences.title', safePrefs.language) || 'Préférences'}
                </h1>
                <p className="text-sm text-slate-600">Personnalisez votre expérience sur la plateforme</p>
              </div>
            </div>

            <Button onClick={handleSave} disabled={isLoading} className="bg-primary hover:bg-primary/90">
              <Save className="w-4 h-4 mr-2" />
              {isLoading
                ? t('common.loading', safePrefs.language) || 'Chargement...'
                : t('common.save', safePrefs.language) || 'Enregistrer'}
            </Button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* User Info Sidebar */}
          <div className="lg:col-span-1">
            <Card className="p-6">
              <div className="text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-xl font-semibold text-primary">
                    {user?.name?.charAt(0)?.toUpperCase() || 'U'}
                  </span>
                </div>
                <h3 className="font-semibold text-slate-900">{user?.name || 'Utilisateur'}</h3>
                <p className="text-sm text-slate-600">{user?.email || '—'}</p>
                <p className="text-xs text-slate-500 mt-2">
                  Compte {user?.type === 'company' ? 'Entreprise' : 'Étudiant'}
                </p>
              </div>
            </Card>
          </div>

          {/* Preferences Tabs */}
          <div className="lg:col-span-3">
            <Card className="p-0 overflow-hidden">
              <Tabs defaultValue="notifications" className="w-full">
                <div className="border-b border-slate-200 px-6 py-4">
                  <TabsList className="grid w-full grid-cols-4">
                    <TabsTrigger value="notifications" className="flex items-center">
                      <Bell className="w-4 h-4 mr-2" />
                      Notifications
                    </TabsTrigger>
                    <TabsTrigger value="display" className="flex items-center">
                      <Palette className="w-4 h-4 mr-2" />
                      Affichage
                    </TabsTrigger>
                    <TabsTrigger value="privacy" className="flex items-center">
                      <Shield className="w-4 h-4 mr-2" />
                      Confidentialité
                    </TabsTrigger>
                    <TabsTrigger value="dashboard" className="flex items-center">
                      <Monitor className="w-4 h-4 mr-2" />
                      Dashboard
                    </TabsTrigger>
                  </TabsList>
                </div>

                {/* Notifications Tab */}
                <TabsContent value="notifications" className="p-6 space-y-6">
                  <div>
                    <h3 className="text-lg font-semibold text-slate-900 mb-4">Notifications</h3>

                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium text-slate-900">Notifications par email</p>
                          <p className="text-sm text-slate-600">Recevoir les notifications importantes par email</p>
                        </div>
                        <Switch
                          checked={!!safePrefs.emailNotifications}
                          onCheckedChange={(checked) => handlePreferenceChange('emailNotifications', checked)}
                        />
                      </div>

                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium text-slate-900">Notifications push</p>
                          <p className="text-sm text-slate-600">Notifications en temps réel dans le navigateur</p>
                        </div>
                        <Switch
                          checked={!!safePrefs.pushNotifications}
                          onCheckedChange={(checked) => handlePreferenceChange('pushNotifications', checked)}
                        />
                      </div>

                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium text-slate-900">Alertes candidatures</p>
                          <p className="text-sm text-slate-600">Notifications pour les nouvelles candidatures</p>
                        </div>
                        <Switch
                          checked={!!safePrefs.applicationAlerts}
                          onCheckedChange={(checked) => handlePreferenceChange('applicationAlerts', checked)}
                        />
                      </div>

                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium text-slate-900">Expiration des offres</p>
                          <p className="text-sm text-slate-600">Alertes avant l'expiration de vos offres</p>
                        </div>
                        <Switch
                          checked={!!safePrefs.offerExpiryAlerts}
                          onCheckedChange={(checked) => handlePreferenceChange('offerExpiryAlerts', checked)}
                        />
                      </div>

                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium text-slate-900">Rapports hebdomadaires</p>
                          <p className="text-sm text-slate-600">Résumé de votre activité chaque semaine</p>
                        </div>
                        <Switch
                          checked={!!safePrefs.weeklyReports}
                          onCheckedChange={(checked) => handlePreferenceChange('weeklyReports', checked)}
                        />
                      </div>

                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium text-slate-900">Emails marketing</p>
                          <p className="text-sm text-slate-600">Nouvelles fonctionnalités et conseils</p>
                        </div>
                        <Switch
                          checked={!!safePrefs.marketingEmails}
                          onCheckedChange={(checked) => handlePreferenceChange('marketingEmails', checked)}
                        />
                      </div>
                    </div>
                  </div>
                </TabsContent>

                {/* Display Tab */}
                <TabsContent value="display" className="p-6 space-y-6">
                  <div>
                    <h3 className="text-lg font-semibold text-slate-900 mb-4">Affichage</h3>

                    <div className="space-y-6">
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">
                          <Palette className="w-4 h-4 inline mr-2" />
                          {t('preferences.theme', safePrefs.language) || 'Thème'}
                        </label>
                        <div className="grid grid-cols-3 gap-3">
                          {[
                            { value: 'light', label: 'Clair', icon: Sun },
                            { value: 'dark', label: 'Sombre', icon: Moon },
                            { value: 'system', label: 'Système', icon: Monitor }
                          ].map(({ value, label, icon: Icon }) => (
                            <button
                              key={value}
                              type="button"
                              onClick={() => handlePreferenceChange('theme', value)}
                              className={`p-3 border-2 rounded-lg flex flex-col items-center space-y-2 transition-colors ${
                                safePrefs.theme === value
                                  ? 'border-primary bg-primary/5'
                                  : 'border-slate-200 hover:border-slate-300'
                              }`}
                            >
                              <Icon className="w-5 h-5" />
                              <span className="text-sm font-medium">{label}</span>
                            </button>
                          ))}
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">
                          <Globe className="w-4 h-4 inline mr-2" />
                          {t('preferences.language', safePrefs.language) || 'Langue'}
                        </label>
                        <select
                          value={safePrefs.language}
                          onChange={(e) => handlePreferenceChange('language', e.target.value)}
                          className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                        >
                          <option value="fr">Français</option>
                          <option value="en">English</option>
                          <option value="ar">العربية</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">
                          <Clock className="w-4 h-4 inline mr-2" />
                          {t('preferences.timezone', safePrefs.language) || 'Fuseau horaire'}
                        </label>
                        <select
                          value={safePrefs.timezone}
                          onChange={(e) => handlePreferenceChange('timezone', e.target.value)}
                          className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                        >
                          <option value="Europe/Paris">Europe/Paris (GMT+1)</option>
                          <option value="Europe/London">Europe/London (GMT+0)</option>
                          <option value="America/New_York">America/New_York (GMT-5)</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">
                          {t('preferences.date_format', safePrefs.language) || 'Format de date'}
                        </label>
                        <select
                          value={safePrefs.dateFormat}
                          onChange={(e) => handlePreferenceChange('dateFormat', e.target.value)}
                          className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                        >
                          <option value="DD/MM/YYYY">DD/MM/YYYY</option>
                          <option value="MM/DD/YYYY">MM/DD/YYYY</option>
                          <option value="YYYY-MM-DD">YYYY-MM-DD</option>
                        </select>
                      </div>
                    </div>
                  </div>
                </TabsContent>

                {/* Privacy Tab */}
                <TabsContent value="privacy" className="p-6 space-y-6">
                  <div>
                    <h3 className="text-lg font-semibold text-slate-900 mb-4">Confidentialité</h3>

                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">Visibilité du profil</label>
                        <select
                          value={safePrefs.profileVisibility}
                          onChange={(e) => handlePreferenceChange('profileVisibility', e.target.value)}
                          className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                        >
                          <option value="public">Public</option>
                          <option value="registered">Utilisateurs connectés uniquement</option>
                          <option value="private">Privé</option>
                        </select>
                      </div>

                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium text-slate-900">Afficher l'email</p>
                          <p className="text-sm text-slate-600">Rendre votre email visible aux autres utilisateurs</p>
                        </div>
                        <Switch
                          checked={!!safePrefs.showEmail}
                          onCheckedChange={(checked) => handlePreferenceChange('showEmail', checked)}
                        />
                      </div>

                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium text-slate-900">Afficher le téléphone</p>
                          <p className="text-sm text-slate-600">Rendre votre numéro visible aux autres utilisateurs</p>
                        </div>
                        <Switch
                          checked={!!safePrefs.showPhone}
                          onCheckedChange={(checked) => handlePreferenceChange('showPhone', checked)}
                        />
                      </div>

                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium text-slate-900">Analyse des données</p>
                          <p className="text-sm text-slate-600">Permettre l'analyse anonyme pour améliorer le service</p>
                        </div>
                        <Switch
                          checked={!!safePrefs.dataAnalytics}
                          onCheckedChange={(checked) => handlePreferenceChange('dataAnalytics', checked)}
                        />
                      </div>
                    </div>
                  </div>
                </TabsContent>

                {/* Dashboard Tab */}
                <TabsContent value="dashboard" className="p-6 space-y-6">
                  <div>
                    <h3 className="text-lg font-semibold text-slate-900 mb-4">Dashboard</h3>

                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">Vue par défaut</label>
                        <select
                          value={safePrefs.defaultView}
                          onChange={(e) => handlePreferenceChange('defaultView', e.target.value)}
                          className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                        >
                          <option value="overview">Vue d'ensemble</option>
                          <option value="offers">Mes offres</option>
                          <option value="applications">Candidatures</option>
                        </select>
                      </div>

                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium text-slate-900">Afficher les statistiques</p>
                          <p className="text-sm text-slate-600">Afficher les cartes de statistiques en haut</p>
                        </div>
                        <Switch
                          checked={!!safePrefs.showStatistics}
                          onCheckedChange={(checked) => handlePreferenceChange('showStatistics', checked)}
                        />
                      </div>

                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium text-slate-900">Actualisation automatique</p>
                          <p className="text-sm text-slate-600">Actualiser automatiquement les données</p>
                        </div>
                        <Switch
                          checked={!!safePrefs.autoRefresh}
                          onCheckedChange={(checked) => handlePreferenceChange('autoRefresh', checked)}
                        />
                      </div>

                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium text-slate-900">Mode compact</p>
                          <p className="text-sm text-slate-600">Affichage plus dense pour plus d'informations</p>
                        </div>
                        <Switch
                          checked={!!safePrefs.compactMode}
                          onCheckedChange={(checked) => handlePreferenceChange('compactMode', checked)}
                        />
                      </div>
                    </div>
                  </div>
                </TabsContent>
              </Tabs>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserPreferences;
