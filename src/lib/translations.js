export const translations = {
  // Navigation
  'nav.dashboard': {
    fr: 'Tableau de bord',
    en: 'Dashboard',
    ar: 'لوحة التحكم',
  },
  'nav.opportunities': {
    fr: 'Opportunités',
    en: 'Opportunities',
    ar: 'الفرص',
  },
  'nav.profile': {
    fr: 'Profil',
    en: 'Profile',
    ar: 'الملف الشخصي',
  },
  'nav.settings': {
    fr: 'Paramètres',
    en: 'Settings',
    ar: 'الإعدادات',
  },
  'nav.logout': {
    fr: 'Déconnexion',
    en: 'Logout',
    ar: 'تسجيل الخروج',
  },

  // Dashboard
  'dashboard.welcome': {
    fr: 'Bienvenue',
    en: 'Welcome',
    ar: 'مرحبا',
  },
  'dashboard.active_offers': {
    fr: 'Offres actives',
    en: 'Active offers',
    ar: 'العروض النشطة',
  },
  'dashboard.applications': {
    fr: 'Candidatures',
    en: 'Applications',
    ar: 'التطبيقات',
  },
  'dashboard.pending': {
    fr: 'En attente',
    en: 'Pending',
    ar: 'في الانتظار',
  },
  'dashboard.retained': {
    fr: 'Retenus',
    en: 'Retained',
    ar: 'محتفظ بها',
  },

  // Preferences
  'preferences.title': {
    fr: 'Préférences',
    en: 'Preferences',
    ar: 'التفضيلات',
  },
  'preferences.saved': {
    fr: 'Préférences sauvegardées',
    en: 'Preferences saved',
    ar: 'تم حفظ التفضيلات',
  },
  'preferences.save_success': {
    fr: 'Vos préférences ont été mises à jour avec succès.',
    en: 'Your preferences have been updated successfully.',
    ar: 'تم تحديث تفضيلاتك بنجاح.',
  },
  'preferences.theme': {
    fr: 'Thème',
    en: 'Theme',
    ar: 'السمة',
  },
  'preferences.language': {
    fr: 'Langue',
    en: 'Language',
    ar: 'اللغة',
  },
  'preferences.timezone': {
    fr: 'Fuseau horaire',
    en: 'Timezone',
    ar: 'المنطقة الزمنية',
  },
  'preferences.date_format': {
    fr: 'Format de date',
    en: 'Date format',
    ar: 'تنسيق التاريخ',
  },

  // Common
  'common.save': {
    fr: 'Sauvegarder',
    en: 'Save',
    ar: 'حفظ',
  },
  'common.cancel': {
    fr: 'Annuler',
    en: 'Cancel',
    ar: 'إلغاء',
  },
  'common.loading': {
    fr: 'Chargement...',
    en: 'Loading...',
    ar: 'جار التحميل...',
  },
  'common.error': {
    fr: 'Erreur',
    en: 'Error',
    ar: 'خطأ',
  },
}

export function t(key, language = 'fr') {
  const translation = translations[key]
  if (!translation) {
    console.warn(`Translation missing for key: ${key}`)
    return key
  }
  return translation[language] || translation.fr || key
}
