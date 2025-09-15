import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  Calendar,
  Clock,
  Users,
  MapPin,
  Video,
  Plus,
  Edit,
  Trash2,
} from 'lucide-react';

const PlanifierEntretien = () => {
  const navigate = useNavigate();
  const [selectedDate, setSelectedDate] = useState('');
  const [showForm, setShowForm] = useState(false);

  // Mock data for scheduled interviews
  const scheduledInterviews = [
    {
      id: 1,
      candidate: 'Ahmed Benali',
      position: 'Développeur Frontend React',
      date: '2024-01-20',
      time: '14:00',
      type: 'Visioconférence',
      status: 'confirmed',
      interviewers: ['Sarah Dubois', 'Mohammed Alami'],
    },
    {
      id: 2,
      candidate: 'Fatima Zahra El Mansouri',
      position: 'Designer UX/UI',
      date: '2024-01-22',
      time: '10:30',
      type: 'Présentiel',
      status: 'pending',
      interviewers: ['Lisa Martin'],
    },
    {
      id: 3,
      candidate: 'Youssef Alami',
      position: 'Marketing Digital',
      date: '2024-01-23',
      time: '16:00',
      type: 'Visioconférence',
      status: 'confirmed',
      interviewers: ['Ahmed Benali', 'Nadia Fassi'],
    },
  ];

  const getStatusClass = (status) => {
    switch (status) {
      case 'confirmed':
        return 'bg-green-100 text-green-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'cancelled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-slate-100 text-slate-800';
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'confirmed':
        return 'Confirmé';
      case 'pending':
        return 'En attente';
      case 'cancelled':
        return 'Annulé';
      default:
        return 'Planifié';
    }
  };

  // Quick form state
  const [form, setForm] = useState({
    candidate: '',
    position: '',
    date: '',
    time: '',
    type: 'Visioconférence',
    interviewers: '',
  });

  const handleFormChange = (field, value) => {
    setForm((p) => ({ ...p, [field]: value }));
  };

  const handleQuickCreate = (e) => {
    e.preventDefault();
    // هنا غير دير أي لوجيك بغيتِ (API لاحقاً). دابا غير console:
    console.log('Create interview:', form);
    setShowForm(false);
    setForm({
      candidate: '',
      position: '',
      date: '',
      time: '',
      type: 'Visioconférence',
      interviewers: '',
    });
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16">
          <div className="flex items-center space-x-4">
            <button
              onClick={() => navigate('/dashboard')}
              className="flex items-center space-x-2 text-slate-600 hover:text-slate-900"
            >
              <ArrowLeft className="w-5 h-5" />
              <span>Retour au dashboard</span>
            </button>
          </div>
          <h1 className="text-lg font-semibold text-slate-900">
            Planification des entretiens
          </h1>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Calendar Section */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg border border-slate-200 p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-semibold text-slate-900">Calendrier</h2>
                <button
                  onClick={() => setShowForm((s) => !s)}
                  className="flex items-center space-x-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium"
                >
                  <Plus className="w-4 h-4" />
                  <span>Nouveau</span>
                </button>
              </div>

              {/* Simple date picker */}
              <div className="space-y-4">
                <input
                  type="date"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              {/* Quick stats */}
              <div className="mt-6 space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-600">Entretiens aujourd&apos;hui</span>
                  <span className="font-medium text-slate-900">2</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-600">Cette semaine</span>
                  <span className="font-medium text-slate-900">5</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-600">En attente confirmation</span>
                  <span className="font-medium text-yellow-600">1</span>
                </div>
              </div>
            </div>

            {/* Quick Form */}
            {showForm && (
              <div className="mt-6 bg-white rounded-lg border border-slate-200 p-6">
                <h3 className="text-lg font-semibold text-slate-900 mb-4">
                  Planifier un entretien
                </h3>
                <form className="space-y-4" onSubmit={handleQuickCreate}>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">
                      Candidat
                    </label>
                    <input
                      type="text"
                      value={form.candidate}
                      onChange={(e) => handleFormChange('candidate', e.target.value)}
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Nom du candidat"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">
                      Poste
                    </label>
                    <input
                      type="text"
                      value={form.position}
                      onChange={(e) => handleFormChange('position', e.target.value)}
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Titre du poste"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">
                      Date et heure
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      <input
                        type="date"
                        value={form.date}
                        onChange={(e) => handleFormChange('date', e.target.value)}
                        className="px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        required
                      />
                      <input
                        type="time"
                        value={form.time}
                        onChange={(e) => handleFormChange('time', e.target.value)}
                        className="px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">
                      Type d&apos;entretien
                    </label>
                    <select
                      value={form.type}
                      onChange={(e) => handleFormChange('type', e.target.value)}
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="Visioconférence">Visioconférence</option>
                      <option value="Présentiel">Présentiel</option>
                      <option value="Téléphone">Téléphone</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">
                      Intervieweurs (séparés par virgule)
                    </label>
                    <input
                      type="text"
                      value={form.interviewers}
                      onChange={(e) => handleFormChange('interviewers', e.target.value)}
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Ex: Sarah Dubois, Mohammed Alami"
                    />
                  </div>

                  <div className="flex space-x-2 pt-2">
                    <button
                      type="button"
                      onClick={() => setShowForm(false)}
                      className="flex-1 px-4 py-2 border border-slate-300 rounded-lg text-slate-700 hover:bg-slate-50"
                    >
                      Annuler
                    </button>
                    <button
                      type="submit"
                      className="flex-1 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg"
                    >
                      Planifier
                    </button>
                  </div>
                </form>
              </div>
            )}
          </div>

          {/* Interviews List */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg border border-slate-200">
              <div className="p-6 border-b border-slate-200">
                <h2 className="text-lg font-semibold text-slate-900">Entretiens planifiés</h2>
                <p className="text-slate-600">
                  {scheduledInterviews.length} entretiens à venir
                </p>
              </div>

              <div className="divide-y divide-slate-200">
                {scheduledInterviews.map((interview) => (
                  <div key={interview.id} className="p-6 hover:bg-slate-50">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <h3 className="font-semibold text-slate-900">
                            {interview.candidate}
                          </h3>
                          <span
                            className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusClass(
                              interview.status
                            )}`}
                          >
                            {getStatusText(interview.status)}
                          </span>
                        </div>

                        <p className="text-slate-600 text-sm mb-3">
                          {interview.position}
                        </p>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-slate-600">
                          <div className="flex items-center">
                            <Calendar className="w-4 h-4 mr-2" />
                            {interview.date}
                          </div>
                          <div className="flex items-center">
                            <Clock className="w-4 h-4 mr-2" />
                            {interview.time}
                          </div>
                          <div className="flex items-center">
                            {interview.type === 'Visioconférence' ? (
                              <Video className="w-4 h-4 mr-2" />
                            ) : (
                              <MapPin className="w-4 h-4 mr-2" />
                            )}
                            {interview.type}
                          </div>
                        </div>

                        <div className="mt-3">
                          <div className="flex items-center text-sm text-slate-600">
                            <Users className="w-4 h-4 mr-2" />
                            Intervieweurs: {interview.interviewers.join(', ')}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center space-x-2 ml-4">
                        <button className="p-2 text-slate-400 hover:text-slate-600">
                          <Edit className="w-4 h-4" />
                        </button>
                        <button className="p-2 text-slate-400 hover:text-red-600">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {scheduledInterviews.length === 0 && (
                <div className="text-center py-12">
                  <Calendar className="w-12 h-12 text-slate-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-slate-900 mb-2">
                    Aucun entretien planifié
                  </h3>
                  <p className="text-slate-500">
                    Commencez par planifier votre premier entretien.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PlanifierEntretien;
