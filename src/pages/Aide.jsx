import { Mail, MessageCircle, LifeBuoy, Clock, FileQuestion } from "lucide-react";

export default function Aide() {
  return (
    <div className="max-w-5xl mx-auto p-8">
      <h1 className="text-3xl md:text-4xl font-bold mb-2">Centre d’aide</h1>
      <p className="text-muted-foreground mb-8">
        Nous sommes là pour vous accompagner. Choisissez le canal qui vous convient.
      </p>

      {/* Cards */}
      <div className="grid gap-6 md:grid-cols-3">
        <div className="rounded-xl border border-border bg-card p-6">
          <div className="flex items-center gap-2 mb-2">
            <Mail className="w-5 h-5 text-primary" />
            <h2 className="font-semibold">Support par email</h2>
          </div>
          <p className="text-muted-foreground mb-4">
            Réponse sous 24h ouvrées. N’oubliez pas de joindre votre numéro et captures d’écran.
          </p>
          <a href="mailto:support@forsafinder.ma" className="text-primary hover:underline">
            support@forsafinder.ma
          </a>
        </div>

        <div className="rounded-xl border border-border bg-card p-6">
          <div className="flex items-center gap-2 mb-2">
            <MessageCircle className="w-5 h-5 text-primary" />
            <h2 className="font-semibold">Chat en direct</h2>
          </div>
          <p className="text-muted-foreground mb-4">
            Disponible du lundi au vendredi de 9h à 18h.
          </p>
          <button className="px-3 py-2 rounded-lg border border-border hover:bg-accent">
            Ouvrir le chat
          </button>
        </div>

        <div className="rounded-xl border border-border bg-card p-6">
          <div className="flex items-center gap-2 mb-2">
            <LifeBuoy className="w-5 h-5 text-primary" />
            <h2 className="font-semibold">Assistance prioritaire</h2>
          </div>
          <p className="text-muted-foreground mb-4">
            Pour les comptes premium/entreprise, un canal dédié est disponible.
          </p>
          <a href="/contact" className="text-primary hover:underline">
            Contacter un conseiller
          </a>
        </div>
      </div>

      {/* Infos pratiques */}
      <div className="mt-10 grid gap-6 md:grid-cols-2">
        <div className="rounded-xl border border-border bg-card p-6">
          <div className="flex items-center gap-2 mb-2">
            <Clock className="w-5 h-5 text-primary" />
            <h2 className="font-semibold">Horaires & délais</h2>
          </div>
          <ul className="list-disc list-inside text-muted-foreground space-y-1">
            <li>Lundi–Vendredi : 9h–18h</li>
            <li>Temps moyen de réponse : &lt; 24h</li>
            <li>Samedi (prioritaire) : 10h–14h</li>
          </ul>
        </div>

        <div className="rounded-xl border border-border bg-card p-6">
          <div className="flex items-center gap-2 mb-2">
            <FileQuestion className="w-5 h-5 text-primary" />
            <h2 className="font-semibold">FAQ populaire</h2>
          </div>
          <ul className="space-y-2">
            <li><a className="text-primary hover:underline" href="/faq">Créer un compte étudiant</a></li>
            <li><a className="text-primary hover:underline" href="/faq">Publier une offre</a></li>
            <li><a className="text-primary hover:underline" href="/faq">Réinitialiser mon mot de passe</a></li>
          </ul>
        </div>
      </div>

      {/* CTA */}
      <div className="mt-10 rounded-xl border border-dashed border-border p-6 text-center">
        <p className="text-muted-foreground mb-3">
          Toujours bloqué ? Expliquez-nous votre problème en détail.
        </p>
        <a href="/contact" className="inline-block px-4 py-2 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90">
          Envoyer un message
        </a>
      </div>
    </div>
  );
}
