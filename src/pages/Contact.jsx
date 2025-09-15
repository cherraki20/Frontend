import { useState } from 'react';
import {
  Mail, Phone, MapPin, Clock, Send, MessageCircle,
  Facebook, Twitter, Linkedin, Instagram
} from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 2000));
    setIsSubmitting(false);
    setSubmitted(true);
  };

  const resetForm = () => {
    setFormData({ name: '', email: '', subject: '', message: '' });
    setSubmitted(false);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-card border-b border-border">
        <div className="max-w-7xl mx-auto px-4 py-10 sm:text-center">
          <h1 className="text-4xl font-bold text-foreground mb-4">
            Contactez-<span className="text-gradient">nous</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Une question, une suggestion, ou besoin d&apos;aide ? Notre équipe est là pour vous accompagner.
          </p>
        </div>
      </div>

      {/* Body */}
      <div className="max-w-7xl mx-auto px-4 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Infos */}
          <div className="space-y-8">
            <div>
              <h2 className="text-2xl font-bold text-foreground mb-6">Nos coordonnées</h2>
              <div className="space-y-6">
                {/* Email */}
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                    <Mail className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Email</h3>
                    <p className="text-muted-foreground">contact@forsafinder.ma</p>
                    <p className="text-sm text-muted-foreground">Réponse sous 24h en moyenne</p>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                    <Phone className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Téléphone</h3>
                    <p className="text-muted-foreground">+212 5 22 XX XX XX</p>
                    <p className="text-sm text-muted-foreground">Lun–Ven 9h–18h</p>
                  </div>
                </div>

                {/* Address */}
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                    <MapPin className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Adresse</h3>
                    <p className="text-muted-foreground">123 Boulevard Mohammed V</p>
                    <p className="text-muted-foreground">Casablanca 20000, Maroc</p>
                  </div>
                </div>

                {/* Hours */}
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                    <Clock className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Horaires</h3>
                    <p className="text-muted-foreground">Lundi – Vendredi : 9h–18h</p>
                    <p className="text-muted-foreground">Samedi : 10h–14h</p>
                    <p className="text-muted-foreground">Dimanche : fermé</p>
                  </div>
                </div>
              </div>
            </div>

            {/* FAQ + Social */}
            <div className="card-premium p-6">
              <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center">
                <MessageCircle className="w-5 h-5 mr-2 text-primary" />
                Questions fréquentes
              </h3>
              <div className="space-y-2 mb-6">
                <a href="#" className="block text-primary hover:underline">Comment créer un compte entreprise ?</a>
                <a href="#" className="block text-primary hover:underline">Comment publier une offre ?</a>
                <a href="#" className="block text-primary hover:underline">Comment contacter un candidat ?</a>
              </div>

              <h3 className="text-lg font-semibold text-foreground mb-4">Suivez-nous</h3>
              <div className="flex gap-3">
                <a
                  href="https://www.facebook.com/profile.php?id=61579799886242"
                  aria-label="Facebook"
                  className="w-10 h-10 rounded-full border border-border text-muted-foreground flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"
                  target="_blank" rel="noreferrer"
                >
                  <Facebook className="w-5 h-5" />
                </a>

                <a
                  href="https://x.com/ForsaFinder"
                  aria-label="X (Twitter)"
                  className="w-10 h-10 rounded-full border border-border text-muted-foreground flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"
                  target="_blank" rel="noreferrer"
                >
                  <Twitter className="w-5 h-5" />
                </a>

                <a
                  href="https://www.linkedin.com/company/108788266/admin/dashboard/"
                  aria-label="LinkedIn"
                  className="w-10 h-10 rounded-full border border-border text-muted-foreground flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"
                  target="_blank" rel="noreferrer"
                >
                  <Linkedin className="w-5 h-5" />
                </a>

                <a
                  href="https://www.instagram.com/forsafinder/"
                  aria-label="Instagram"
                  className="w-10 h-10 rounded-full border border-border text-muted-foreground flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"
                  target="_blank" rel="noreferrer"
                >
                  <Instagram className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div>
            <div className="card-premium p-6">
              {!submitted ? (
                <>
                  <h2 className="text-2xl font-bold text-foreground mb-6">Envoyez-nous un message</h2>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Name */}
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
                        Nom complet *
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Votre nom complet"
                        className="w-full px-4 py-3 bg-input border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20"
                        required
                      />
                    </div>

                    {/* Email */}
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                        Adresse email *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="votre@email.com"
                        className="w-full px-4 py-3 bg-input border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20"
                        required
                      />
                    </div>

                    {/* Subject */}
                    <div>
                      <label htmlFor="subject" className="block text-sm font-medium text-foreground mb-2">
                        Sujet *
                      </label>
                      <select
                        id="subject"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-input border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20"
                        required
                      >
                        <option value="">Sélectionnez un sujet</option>
                        <option value="support">Support technique</option>
                        <option value="partnership">Partenariat</option>
                        <option value="billing">Facturation</option>
                        <option value="feedback">Suggestion / Feedback</option>
                        <option value="other">Autre</option>
                      </select>
                    </div>

                    {/* Message */}
                    <div>
                      <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
                        Message *
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        rows={6}
                        placeholder="Décrivez votre demande en détail..."
                        className="w-full px-4 py-3 bg-input border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20"
                        required
                      />
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-primary hover:bg-primary/90 text-primary-foreground px-4 py-3 rounded-lg font-semibold transition-colors disabled:opacity-70 flex items-center justify-center"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="animate-spin rounded-full h-5 w-5 border-2 border-primary-foreground border-b-transparent mr-2" />
                          Envoi en cours...
                        </>
                      ) : (
                        <>
                          <Send className="w-5 h-5 mr-2" />
                          Envoyer le message
                        </>
                      )}
                    </button>
                  </form>
                </>
              ) : (
                <div className="text-center py-8">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Send className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-2">Message envoyé !</h3>
                  <p className="text-muted-foreground mb-6">
                    Nous avons bien reçu votre message et vous répondrons dans les plus brefs délais.
                  </p>
                  <button
                    onClick={resetForm}
                    className="bg-primary hover:bg-primary/90 text-primary-foreground px-6 py-3 rounded-lg font-semibold transition-colors"
                  >
                    Envoyer un autre message
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
