// src/pages/Opportunities.jsx
import { useEffect, useMemo, useState } from "react";
import { MapPin, Clock, Building, Filter, Search, Briefcase, GraduationCap } from "lucide-react";
import api from "../lib/api";

const statusText = (s) =>
  s === "accepted" ? "Retenu" : s === "rejected" ? "Refusé" : s === "interview" ? "Entretien" : "En attente";

export default function Opportunities() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  const [searchTerm, setSearchTerm] = useState("");
  const [filters, setFilters] = useState({ type: "", city: "" });

  // طلباتي (باش نعرف واش طبّقت)
  const [appliedMap, setAppliedMap] = useState({}); // { oppId: "pending|accepted|rejected|interview" }

  const load = async () => {
    setLoading(true);
    try {
      const [oppsRes, mineRes] = await Promise.all([
        api.get("/opportunities"),
        api.get("/applications/mine"), // خاص تكون داير login
      ]);
      setItems(oppsRes.data.items || []);

      const map = {};
      (mineRes.data.items || mineRes.data || []).forEach((a) => {
        if (a.opportunity?._id) map[a.opportunity._id] = a.status || "pending";
      });
      setAppliedMap(map);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const cities = useMemo(() => {
    const s = new Set();
    items.forEach((x) => x.location && s.add(x.location));
    return Array.from(s);
  }, [items]);

  const types = ["internship", "job", "part-time", "contract"].filter(Boolean);

  const filtered = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return items.filter((o) => {
      const t = !filters.type || o.type === filters.type;
      const c = !filters.city || o.location === filters.city;
      const s =
        !q ||
        o.title?.toLowerCase().includes(q) ||
        o.companyName?.toLowerCase().includes(q) ||
        o.location?.toLowerCase().includes(q) ||
        o.description?.toLowerCase().includes(q);
      return t && c && s;
    });
  }, [items, searchTerm, filters]);

  const typeIcon = (type) => {
    switch (type) {
      case "internship":
        return <GraduationCap className="w-4 h-4" />;
      case "job":
      default:
        return <Briefcase className="w-4 h-4" />;
    }
  };

  const typePill = (type) =>
    type === "internship"
      ? "bg-blue-100 text-blue-800"
      : "bg-green-100 text-green-800";

  const apply = async (opp) => {
    if (appliedMap[opp._id]) return;
    try {
      await api.post("/applications", { opportunityId: opp._id });
      // تحديث سريع فالماب
      setAppliedMap((m) => ({ ...m, [opp._id]: "pending" }));
      // اختيارياً: رجّع لائحة الطلبات من جديد باش تتأكد
      // const mine = await api.get("/applications/mine");
      // ...
    } catch (e) {
      const msg = e?.response?.data?.message || "Erreur lors de la candidature";
      // إذا كان "You already applied", نعلّموها فـ UI
      if (/already applied/i.test(msg)) {
        setAppliedMap((m) => ({ ...m, [opp._id]: "pending" }));
      }
      alert(msg);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="bg-card border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:text-center py-10">
          <h1 className="text-3xl font-bold text-foreground mb-4">
            Découvrez vos <span className="text-gradient">opportunités</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Explorez des offres et postulez directement. Votre statut s’affiche تلقائياً.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar Filters */}
          <div className="lg:col-span-1">
            <div className="card-premium sticky top-20">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-semibold text-foreground flex items-center">
                  <Filter className="w-5 h-5 mr-2 text-primary" />
                  Filtres
                </h2>
                <button
                  onClick={() => {
                    setFilters({ type: "", city: "" });
                    setSearchTerm("");
                  }}
                  className="text-sm text-primary hover:text-primary/80"
                >
                  Réinitialiser
                </button>
              </div>

              <div className="mb-6">
                <label className="block text-sm font-medium text-foreground mb-2">Recherche</label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground w-5 h-5" />
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-12 pr-4 py-3 bg-input border border-border rounded-lg focus:ring-2 focus:ring-ring/20 focus:border-primary text-foreground placeholder:text-muted-foreground"
                    placeholder="Rechercher..."
                  />
                </div>
              </div>

              <div className="mb-6">
                <label className="block text-sm font-medium text-foreground mb-2">Type</label>
                <select
                  value={filters.type}
                  onChange={(e) => setFilters((f) => ({ ...f, type: e.target.value }))}
                  className="w-full px-4 py-3 bg-input border border-border rounded-lg focus:ring-2 focus:ring-ring/20 focus:border-primary text-foreground"
                >
                  <option value="">Tous</option>
                  {types.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>

              <div className="mb-2">
                <label className="block text-sm font-medium text-foreground mb-2">Ville</label>
                <select
                  value={filters.city}
                  onChange={(e) => setFilters((f) => ({ ...f, city: e.target.value }))}
                  className="w-full px-4 py-3 bg-input border border-border rounded-lg focus:ring-2 focus:ring-ring/20 focus:border-primary text-foreground"
                >
                  <option value="">Toutes les villes</option>
                  {cities.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* List */}
          <div className="lg:col-span-3">
            <div className="flex items-center justify-between mb-6">
              <p className="text-muted-foreground">
                <span className="font-semibold text-foreground">{filtered.length}</span> opportunités trouvées
              </p>
            </div>

            <div className="space-y-6">
              {filtered.map((opp) => {
                const applied = appliedMap[opp._id];
                return (
                  <div key={opp._id} className="card-feature">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-start space-x-4">
                        <div className="w-16 h-16 bg-gradient-to-br from-primary/10 to-primary/20 rounded-xl flex items-center justify-center text-2xl">
                          {opp.companyName?.[0]?.toUpperCase() || "🏢"}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center space-x-3 mb-2">
                            <h3 className="text-xl font-semibold text-foreground">{opp.title}</h3>
                            <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${typePill(opp.type)}`}>
                              {typeIcon(opp.type)}
                              <span className="ml-1">{opp.type}</span>
                            </span>
                            {applied && (
                              <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-slate-100 text-slate-800">
                                Statut: {statusText(applied)}
                              </span>
                            )}
                          </div>

                          <div className="flex items-center space-x-4 text-muted-foreground mb-3">
                            <div className="flex items-center">
                              <Building className="w-4 h-4 mr-1" />
                              <span className="text-sm">{opp.companyName || "—"}</span>
                            </div>
                            <div className="flex items-center">
                              <MapPin className="w-4 h-4 mr-1" />
                              <span className="text-sm">{opp.location || "—"}</span>
                            </div>
                            <div className="flex items-center">
                              <Clock className="w-4 h-4 mr-1" />
                              <span className="text-sm">
                                {opp.salaryText || (opp.salaryMin || opp.salaryMax ? `${opp.salaryMin || 0}-${opp.salaryMax || 0}` : "—")}
                              </span>
                            </div>
                          </div>

                          <p className="text-muted-foreground mb-4">
                            {opp.description?.slice(0, 200) || ""}{opp.description?.length > 200 ? "…" : ""}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="flex justify-end">
                      {applied ? (
                        <button
                          disabled
                          className="bg-muted text-foreground/70 cursor-not-allowed px-6 py-2 rounded-lg font-medium"
                        >
                          Déjà postulé — {statusText(applied)}
                        </button>
                      ) : (
                        <button
                          onClick={() => apply(opp)}
                          className="bg-primary hover:bg-primary/90 text-primary-foreground px-6 py-2 rounded-lg font-medium transition-colors"
                        >
                          Postuler maintenant
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {!loading && filtered.length === 0 && (
              <div className="text-center py-12">
                <div className="w-24 h-24 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
                  <Search className="w-12 h-12 text-muted-foreground" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">Aucune opportunité trouvée</h3>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
