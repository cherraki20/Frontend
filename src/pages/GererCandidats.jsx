// src/pages/GererCandidats.jsx
import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Users,
  Search,
  Filter,
  Download,
  MoreVertical,
  Calendar,
  MessageSquare,
  Eye,
} from "lucide-react";
import api from "../lib/api";

// ===== Helpers =====
const statusClass = (s) =>
  s === "accepted"
    ? "bg-green-100 text-green-800"
    : s === "rejected"
    ? "bg-red-100 text-red-800"
    : s === "interview"
    ? "bg-blue-100 text-blue-800"
    : "bg-yellow-100 text-yellow-800";

const statusText = (s) =>
  s === "accepted"
    ? "Retenu"
    : s === "rejected"
    ? "Refusé"
    : s === "interview"
    ? "Entretien"
    : "En attente";

const toFR = (d) =>
  d
    ? new Date(d).toLocaleDateString("fr-FR", {
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
      })
    : "—";

// نبني BASE URL مطلق من .env
const API_BASE = (import.meta.env.VITE_API_URL || "http://localhost:4000").replace(/\/$/, "");

// يحوّل أي مسار نسبي إلى رابط مطلق
const absUrl = (u) => {
  if (!u) return null;
  if (/^https?:\/\//i.test(u)) return u;
  return `${API_BASE}${u.startsWith("/") ? "" : "/"}${u}`;
};

// كنفضلو CV المحلي (uploads) إن وُجد
const preferLocalCv = (app, cand) => {
  const isLocal = (u) => !!u && /\/uploads\//.test(u);
  if (isLocal(cand?.cvUrl)) return absUrl(cand.cvUrl);
  if (isLocal(app?.cvUrl)) return absUrl(app.cvUrl);
  return absUrl(app?.cvUrl || cand?.cvUrl); // fallback: خارجي ولا اللي كاين
};

export default function GererCandidats() {
  const navigate = useNavigate();

  const [items, setItems] = useState([]); // candidatures réelles
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [openMenuId, setOpenMenuId] = useState(null); // menu des actions (…)

  const load = async () => {
    setLoading(true);
    try {
      const { data } = await api.get("/applications/for-company");
      setItems(data.items || data || []);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
    const onDoc = () => setOpenMenuId(null);
    document.addEventListener("click", onDoc);
    return () => document.removeEventListener("click", onDoc);
  }, []);

  const filtered = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return (items || []).filter((a) => {
      const candObj =
        a.applicant && typeof a.applicant === "object"
          ? a.applicant
          : null;

      const candName =
        candObj?.name ||
        [candObj?.firstName, candObj?.lastName].filter(Boolean).join(" ") ||
        "";

      const offer = a.opportunity?.title || a.offer || "";

      const matchesSearch =
        !q ||
        candName.toLowerCase().includes(q) ||
        offer.toLowerCase().includes(q);

      const matchesStatus = statusFilter === "all" || a.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [items, searchTerm, statusFilter]);

  const changeStatus = async (id, next) => {
    try {
      await api.patch(`/applications/${id}/status`, { status: next });
      setItems((prev) => prev.map((x) => (x._id === id ? { ...x, status: next } : x)));
      setOpenMenuId(null);
    } catch (e) {
      alert(e?.response?.data?.message || "Erreur lors de la mise à jour du statut");
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:flex items-center justify-between h-16">
          <div className="flex items-center space-x-4">
            <button
              onClick={() => navigate("/dashboard")}
              className="flex items-center space-x-2 text-slate-600 hover:text-slate-900"
            >
              <ArrowLeft className="w-5 h-5" />
              <span>Retour au dashboard</span>
            </button>
          </div>
          <h1 className="text-lg font-semibold text-slate-900">Gestion des candidats</h1>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-lg border border-slate-200">
          {/* Header with filters */}
          <div className="p-6 border-b border-slate-200">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-2xl font-bold text-slate-900">Candidatures reçues</h2>
                <p className="text-slate-600">
                  {loading ? "Chargement…" : `${filtered.length} candidatures`}
                </p>
              </div>
              <button
                onClick={() => window.print()}
                className="flex items-center space-x-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium"
              >
                <Download className="w-4 h-4" />
                <span>Exporter</span>
              </button>
            </div>

            {/* Search and filters */}
            <div className="flex items-center space-x-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-2.5 w-5 h-5 text-slate-400" />
                <input
                  type="text"
                  placeholder="Rechercher par nom ou poste..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div className="relative">
                <Filter className="absolute left-3 top-2.5 w-5 h-5 text-slate-400" />
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="pl-10 pr-8 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="all">Tous les statuts</option>
                  <option value="pending">En attente</option>
                  <option value="accepted">Retenus</option>
                  <option value="rejected">Refusés</option>
                  <option value="interview">Entretien</option>
                </select>
              </div>
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                    Candidat
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                    Poste
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                    Expérience
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                    Date
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                    Statut
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-slate-200">
                {!loading &&
                  filtered.map((a) => {
                    const candObj =
                      a.applicant && typeof a.applicant === "object" ? a.applicant : null;

                    const candidateName =
                      candObj?.name ||
                      [candObj?.firstName, candObj?.lastName].filter(Boolean).join(" ") ||
                      "Candidat";

                    const candidateEmail = candObj?.email || "—";
                    const phone = candObj?.phone || candObj?.mobile || "—";
                    const experience = a.yearsOfExperience ? `${a.yearsOfExperience} ans` : "—";
                    const offerTitle = a.opportunity?.title || a.offer || "—";
                    const appliedDate = toFR(a.createdAt);

                    // ✅ اختَر الرابط الأفضل لعرض الـ CV
                    const cvLink = preferLocalCv(a, candObj);

                    return (
                      <tr key={a._id} className="hover:bg-slate-50 relative">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center">
                            <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center mr-3">
                              <Users className="w-5 h-5 text-blue-600" />
                            </div>
                            <div>
                              <div className="text-sm font-medium text-slate-900">{candidateName}</div>
                              <div className="text-sm text-slate-500">{candidateEmail}</div>
                              <div className="text-xs text-slate-400">{phone}</div>
                            </div>
                          </div>
                        </td>

                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-slate-900">{offerTitle}</div>
                        </td>

                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-slate-900">{experience}</div>
                        </td>

                        <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">
                          {appliedDate}
                        </td>

                        <td className="px-6 py-4 whitespace-nowrap">
                          <span
                            className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${statusClass(
                              a.status
                            )}`}
                          >
                            {statusText(a.status)}
                          </span>
                        </td>

                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                          <div className="flex items-center space-x-2">
                            {cvLink ? (
                              <a
                                href={cvLink}
                                target="_blank"
                                rel="noreferrer"
                                className="text-blue-600 hover:text-blue-800 flex items-center"
                                title="Voir le CV"
                              >
                                <Eye className="w-4 h-4 mr-1" />
                                CV
                              </a>
                            ) : (
                              <button className="text-slate-400 cursor-not-allowed flex items-center" title="CV indisponible">
                                <Eye className="w-4 h-4 mr-1" />
                                CV
                              </button>
                            )}

                            <button className="text-blue-600 hover:text-blue-800 flex items-center" title="Message">
                              <MessageSquare className="w-4 h-4 mr-1" />
                              Message
                            </button>

                            <button className="text-green-600 hover:text-green-800 flex items-center" title="Planifier un entretien">
                              <Calendar className="w-4 h-4 mr-1" />
                              Entretien
                            </button>

                            {/* Menu "…" لتغيير الحالة */}
                            <div className="relative">
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setOpenMenuId((v) => (v === a._id ? null : a._id));
                                }}
                                className="text-slate-400 hover:text-slate-600"
                              >
                                <MoreVertical className="w-4 h-4" />
                              </button>

                              {openMenuId === a._id && (
                                <div
                                  className="absolute right-0 mt-2 w-40 bg-white border border-slate-200 rounded-md shadow-lg z-10"
                                  onClick={(e) => e.stopPropagation()}
                                >
                                  <button
                                    onClick={() => changeStatus(a._id, "accepted")}
                                    className="w-full text-left px-3 py-2 text-sm hover:bg-slate-50"
                                  >
                                    Marquer « Retenu »
                                  </button>
                                  <button
                                    onClick={() => changeStatus(a._id, "rejected")}
                                    className="w-full text-left px-3 py-2 text-sm hover:bg-slate-50"
                                  >
                                    Marquer « Refusé »
                                  </button>
                                  <button
                                    onClick={() => changeStatus(a._id, "pending")}
                                    className="w-full text-left px-3 py-2 text-sm hover:bg-slate-50"
                                  >
                                    Remettre « En attente »
                                  </button>
                                </div>
                              )}
                            </div>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
              </tbody>
            </table>
          </div>

          {!loading && filtered.length === 0 && (
            <div className="text-center py-12">
              <Users className="w-12 h-12 text-slate-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-slate-900 mb-2">Aucune candidature trouvée</h3>
              <p className="text-slate-500">Modifiez vos filtres ou attendez de nouvelles candidatures.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
