import { createContext, useContext, useEffect, useMemo, useState } from "react";

const DEFAULT_PREFS = {
  emailNotifications: true,
  pushNotifications: false,
  applicationAlerts: true,
  offerExpiryAlerts: true,
  weeklyReports: false,
  marketingEmails: false,
  theme: "system",
  language: "fr",
  timezone: "Europe/Paris",
  dateFormat: "DD/MM/YYYY",
  profileVisibility: "registered",
  showEmail: false,
  showPhone: false,
  dataAnalytics: true,
  defaultView: "overview",
  showStatistics: true,
  autoRefresh: false,
  compactMode: false,
};

const PreferencesContext = createContext({
  preferences: DEFAULT_PREFS,
  updatePreference: () => {},
});

export const PreferencesProvider = ({ children }) => {
  const [preferences, setPreferences] = useState(DEFAULT_PREFS);

  // Hydrate from localStorage
  useEffect(() => {
    const raw = localStorage.getItem("ff_prefs");
    if (raw) {
      try {
        const parsed = JSON.parse(raw);
        setPreferences((prev) => ({ ...prev, ...parsed }));
      } catch {}
    }
  }, []);

  // Persist to localStorage
  useEffect(() => {
    localStorage.setItem("ff_prefs", JSON.stringify(preferences));
  }, [preferences]);

  const updatePreference = (key, value) => {
    setPreferences((prev) => ({ ...prev, [key]: value }));
  };

  const value = useMemo(() => ({ preferences, updatePreference }), [preferences]);

  return (
    <PreferencesContext.Provider value={value}>
      {children}
    </PreferencesContext.Provider>
  );
};

export const usePreferences = () => useContext(PreferencesContext);
