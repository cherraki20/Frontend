// src/pages/PublierOffre.jsx
import { useState } from "react";
import { MapPin, Banknote, Briefcase, Building2 } from "lucide-react";
import api from "../lib/api";
import { useNavigate } from "react-router-dom";

const TYPES = [
  { value: "internship", label: "Stage" },
  { value: "job", label: "CDI" },
  { value: "apprenticeship", label: "Alternance" },
  { value: "fixed_term", label: "CDD" },
  { value: "part_time", label: "Temps partiel" },
  { value: "volunteering", label: "Bénévolat" },
  { value: "scholarship", label: "Bourse" },
];

export default function PublierOffre() {
  const [form, setForm] = useState({
    title: "",
    companyName: "",
    location: "",
    type: "",
    salaryText: "",
    salaryMin: "",
    salaryMax: "",
    description: "",
    requirements: "",
    isActive: true,
  });

  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);
  const nav = useNavigate();

  const onChange = (e) => setForm((s) => ({ ...s, [e.target.name]: e.target.value }));

  const validate = () => {
    if (!form.title.trim() || form.title.trim().length < 6) return "Le titre doit contenir au moins 6 caractères.";
    if (!form.description.trim() || form.description.trim().length < 20) return "La description doit contenir au moins 20 caractères.";
    if (!form.type) return "Choisissez un type de contrat.";
    return "";
  };

  const submit = async (e) => {
    e.preventDefault();
    setErr("");
    const v = validate();
    if (v) { setErr(v); return; }

    setLoading(true);
    try {
      const payload = {
        title: form.title,
        companyName: form.companyName,
        location: form.location,
        type: form.type,
        salaryText: form.salaryText,
        salaryMin: Number(form.salaryMin || 0),
        salaryMax: Number(form.salaryMax || 0),
        description: form.description,
        requirements: form.requirements,
        isActive: true,
      };
      await api.post("/opportunities", payload);
      alert("Offre publiée ✅");
      nav("/opportunities");
    } catch (e2) {
      setErr(e2?.response?.data?.message || "Erreur lors de la création de l’offre.");
    } finally {
      setLoading(false);
    }
  };

  const input = "w-full px-3 py-3 bg-input border border-border rounded-lg focus:ring-2 focus:ring-ring/20 focus:border-primary";

  return (
    <div className="max-w-5xl mx-auto py-8 px-4">
      <div className="text-sm text-muted-foreground mb-2">
        <a href="/dashboard" className="hover:underline">Retour au dashboard</a>
      </div>
      <h1 className="text-xl sm:text-2xl font-semibold text-foreground mb-6">Publier une nouvelle offre</h1>

      <form onSubmit={submit} className="card-premium space-y-5">
        {err && <div className="px-4 py-3 rounded-lg border border-destructive/30 bg-destructive/10 text-destructive text-sm">{err}</div>}

        {/* Titre + Entreprise */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-2">Titre du poste *</label>
            <input
              name="title"
              value={form.title}
              onChange={onChange}
              placeholder="Ex: Développeur Frontend React"
              className={input}
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Entreprise *</label>
            <div className="relative">
              <Building2 className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <input
                name="companyName"
                value={form.companyName}
                onChange={onChange}
                placeholder="Ex: TechCorp"
                className={`pl-9 ${input}`}
              />
            </div>
          </div>
        </div>

        {/* Localisation + Type */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-2">Localisation *</label>
            <div className="relative">
              <MapPin className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <input
                name="location"
                value={form.location}
                onChange={onChange}
                placeholder="Ex: Casablanca, Maroc"
                className={`pl-9 ${input}`}
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Type de contrat *</label>
            <div className="relative">
              <Briefcase className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <select
                name="type"
                value={form.type}
                onChange={onChange}
                className={`pl-9 ${input}`}
                required
              >
                <option value="">Sélectionner un type</option>
                {TYPES.map((t) => (
                  <option key={t.value} value={t.value}>{t.label}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Salaire */}
        <div>
          <label className="block text-sm font-medium mb-2">Salaire (optionnel)</label>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div className="relative">
              <Banknote className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <input
                name="salaryText"
                value={form.salaryText}
                onChange={onChange}
                placeholder="Ex: 8000-12000 MAD"
                className={`pl-9 ${input}`}
              />
            </div>
            <input
              type="number" min="0" step="100"
              name="salaryMin"
              value={form.salaryMin}
              onChange={onChange}
              placeholder="Min"
              className={input}
            />
            <input
              type="number" min="0" step="100"
              name="salaryMax"
              value={form.salaryMax}
              onChange={onChange}
              placeholder="Max"
              className={input}
            />
          </div>
        </div>

        {/* Description */}
        <div>
          <label className="block text-sm font-medium mb-2">Description du poste *</label>
          <textarea
            name="description"
            value={form.description}
            onChange={onChange}
            rows={6}
            placeholder="Décrivez les missions, responsabilités et environnement de travail…"
            className={input}
            required
          />
        </div>

        {/* Exigences */}
        <div>
          <label className="block text-sm font-medium mb-2">Exigences et qualifications</label>
          <textarea
            name="requirements"
            value={form.requirements}
            onChange={onChange}
            rows={4}
            placeholder="Compétences requises, formation, expérience…"
            className={input}
          />
        </div>

        {/* Actions */}
        <div className="flex items-center gap-3 justify-end pt-2">
          <button
            type="button"
            onClick={() => setForm({
              title:"", companyName:"", location:"", type:"", salaryText:"", salaryMin:"", salaryMax:"",
              description:"", requirements:"", isActive:true
            })}
            className="px-6 py-3 rounded-lg border border-border hover:bg-muted"
          >
            Annuler
          </button>
          <button
            disabled={loading}
            className="bg-primary text-primary-foreground px-6 py-3 rounded-lg hover:bg-primary/90 disabled:opacity-50"
          >
            {loading ? "Enregistrement..." : "Publier l’offre"}
          </button>
        </div>
      </form>
    </div>
  );
}
