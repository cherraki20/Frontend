// src/pages/ProfileEditor.jsx
import { useEffect, useState } from 'react';
import api from '../lib/api';
import { User, Mail, GraduationCap, BookOpen, Upload, FileText } from 'lucide-react';

export default function ProfileEditor() {
  const [form, setForm] = useState({
    firstName: '', lastName: '', university: '', fieldOfStudy: '', cvUrl: '', email: ''
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');

  const load = async () => {
    setLoading(true);
    setError('');
    try {
      const { data } = await api.get('/profile');
      setForm({
        firstName: data?.profile?.firstName || '',
        lastName:  data?.profile?.lastName  || '',
        university: data?.profile?.university || '',
        fieldOfStudy: data?.profile?.fieldOfStudy || '',
        cvUrl:     data?.profile?.cvUrl || '',
        email:     data?.email || '',
      });
    } catch (e) {
      setError(e?.response?.data?.message || 'Erreur lors du chargement du profil');
    } finally { setLoading(false); }
  };

  useEffect(() => { load(); }, []);

  const onChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const onSave = async () => {
    setSaving(true);
    setError('');
    try {
      await api.put('/profile', {
        firstName: form.firstName,
        lastName: form.lastName,
        university: form.university,
        fieldOfStudy: form.fieldOfStudy,
        cvUrl: form.cvUrl,
      });
    } catch (e) {
      setError(e?.response?.data?.message || 'Échec de la sauvegarde');
    } finally { setSaving(false); }
  };

  const onPickCv = () => document.getElementById('cv-input')?.click();

  const onUploadCv = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setError('');
    try {
      const fd = new FormData();
      fd.append('cv', file);
      const { data } = await api.post('/profile/cv', fd, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      setForm(f => ({ ...f, cvUrl: data.url }));
    } catch (e) {
      setError(e?.response?.data?.message || 'Échec du téléversement du CV');
    } finally { setUploading(false); e.target.value = ''; }
  };

  if (loading) return <div className="p-6">Chargement…</div>;

  return (
    <div className="space-y-6">
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">{error}</div>
      )}

      {/* Informations personnelles */}
      <div className="card-premium">
        <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
          <User className="w-5 h-5 mr-2 text-primary" /> Informations personnelles
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Prénom</label>
            <input
              name="firstName"
              value={form.firstName}
              onChange={onChange}
              className="w-full px-4 py-3 border border-gray-200 rounded-lg"
              placeholder="Votre prénom"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Nom</label>
            <input
              name="lastName"
              value={form.lastName}
              onChange={onChange}
              className="w-full px-4 py-3 border border-gray-200 rounded-lg"
              placeholder="Votre nom"
            />
          </div>
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                value={form.email}
                readOnly
                className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-lg bg-gray-50"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Formation */}
      <div className="card-premium">
        <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
          <GraduationCap className="w-5 h-5 mr-2 text-primary" /> Formation académique
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Université</label>
            <input
              name="university"
              value={form.university}
              onChange={onChange}
              className="w-full px-4 py-3 border border-gray-200 rounded-lg"
              placeholder="Université"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Domaine d'étude</label>
            <div className="relative">
              <BookOpen className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                name="fieldOfStudy"
                value={form.fieldOfStudy}
                onChange={onChange}
                className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-lg"
                placeholder="Informatique, Marketing…"
              />
            </div>
          </div>
        </div>
      </div>

      {/* CV */}
      <div className="card-premium">
        <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
          <FileText className="w-5 h-5 mr-2 text-primary" /> Curriculum Vitae
        </h3>

        <input id="cv-input" type="file" accept=".pdf,.doc,.docx" className="hidden" onChange={onUploadCv} />

        <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
          <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-600 mb-2">Glissez votre CV ici ou cliquez pour sélectionner</p>
          <p className="text-sm text-gray-500">Formats acceptés: PDF, DOC, DOCX (max 5MB)</p>

          <div className="mt-4 flex items-center justify-center gap-3">
            <button
              onClick={onPickCv}
              disabled={uploading}
              className="bg-primary hover:bg-primary/90 text-white px-6 py-2 rounded-lg font-medium disabled:opacity-50"
            >
              {uploading ? 'Téléversement…' : 'Télécharger mon CV'}
            </button>

            {form.cvUrl && (
              <a
                href={form.cvUrl}
                target="_blank"
                rel="noreferrer"
                className="text-primary hover:text-primary/80 underline"
              >
                Voir mon CV
              </a>
            )}
          </div>
        </div>
      </div>

      <div className="flex justify-end">
        <button
          onClick={onSave}
          disabled={saving}
          className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-2 rounded-lg font-medium disabled:opacity-50"
        >
          {saving ? 'Enregistrement…' : 'Enregistrer'}
        </button>
      </div>
    </div>
  );
}
