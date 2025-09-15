import { MessageCircle } from "lucide-react";

export default function Messages() {
  return (
    <div className="max-w-5xl mx-auto p-6">
      <div className="mb-6 flex items-center gap-2">
        <MessageCircle className="h-6 w-6" />
        <h1 className="text-2xl font-bold">Messages</h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-[280px_1fr] gap-4">
        <aside className="rounded-xl border border-border bg-card">
          <div className="p-3 border-b border-border font-medium">Conversations</div>
          <div className="divide-y divide-border">
            {["DevCorp", "DataLab", "Mentor"].map((c) => (
              <button key={c} className="w-full text-left px-3 py-2 hover:bg-emerald-50 transition">{c}</button>
            ))}
          </div>
        </aside>

        <section className="rounded-xl border border-border bg-card p-4">
          <p className="text-muted-foreground text-sm">
            Sélectionnez une conversation à gauche pour afficher les messages.
          </p>
        </section>
      </div>
    </div>
  );
}
