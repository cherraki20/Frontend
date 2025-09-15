// src/components/StudentHeaderActions.jsx
import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Bell, MessageCircle, UserRound, LogOut, Settings,
  ClipboardList, User2, ChevronRight
} from "lucide-react";

export default function StudentHeaderActions() {
  const navigate = useNavigate();
  const [openMenu, setOpenMenu] = useState(null); // "notif" | "msg" | "profile" | null
  const wrapperRef = useRef(null);

  useEffect(() => {
    function onDocClick(e) {
      if (!wrapperRef.current) return;
      if (!wrapperRef.current.contains(e.target)) setOpenMenu(null);
    }
    document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, []);

  const notifications = [
    { id: 1, text: "Nouvelle opportunité: Stagiaire Frontend", time: "il y a 2h" },
    { id: 2, text: "Votre candidature 'DataLab' est en cours", time: "il y a 1j" },
  ];

  const messages = [
    { id: 1, from: "HR • DevCorp", preview: "Bonjour, pouvons-nous fixer un call ?", time: "08:15" },
    { id: 2, from: "Recruiter • DataLab", preview: "Merci pour la candidature 👍", time: "Hier" },
    { id: 3, from: "Mentor", preview: "Pense à ton portfolio 😄", time: "Mar" },
  ];

  // زر دائري بنفس الستايل
  const IconBtn = ({ title, onClick, children, badge }) => (
    <button
      title={title}
      onClick={onClick}
      className="relative inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-foreground hover:bg-emerald-50 transition"
    >
      {children}
      {badge ? <span className="absolute -top-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-emerald-500" /> : null}
    </button>
  );

  // عنصر داخل المينيو — لون hover موحّد
  const Item = ({ children, onClick }) => (
    <button
      onClick={onClick}
      className="w-full text-left flex items-center gap-3 px-4 py-2.5 hover:bg-emerald-50 transition"
    >
      {children}
    </button>
  );

  return (
    <div ref={wrapperRef} className="relative flex items-center gap-3">
      {/* 🔔 Notifications */}
      <IconBtn title="Notifications" onClick={() => setOpenMenu(openMenu === "notif" ? null : "notif")} badge>
        <Bell className="h-5 w-5" />
      </IconBtn>

      {openMenu === "notif" && (
        <div className="absolute right-24 top-12 z-30 w-80 overflow-hidden rounded-xl border border-border bg-popover shadow-xl">
          <div className="px-4 py-3 border-b border-border">
            <h4 className="font-semibold">Notifications</h4>
            <p className="text-xs text-muted-foreground">Dernières mises à jour</p>
          </div>
          <div className="max-h-72 overflow-auto divide-y divide-border">
            {notifications.map(n => (
              <div key={n.id} className="px-4 py-3 text-sm">
                <p className="text-foreground">{n.text}</p>
                <p className="text-xs text-muted-foreground">{n.time}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 💬 Messages */}
      <IconBtn title="Messages" onClick={() => setOpenMenu(openMenu === "msg" ? null : "msg")} badge>
        <MessageCircle className="h-5 w-5" />
      </IconBtn>

      {openMenu === "msg" && (
        <div className="absolute right-12 top-12 z-30 w-96 overflow-hidden rounded-xl border border-border bg-popover shadow-xl">
          <div className="px-4 py-3 border-b border-border flex items-center justify-between">
            <div>
              <h4 className="font-semibold">Messages</h4>
              <p className="text-xs text-muted-foreground">Aperçu de votre boîte</p>
            </div>
            <button
              onClick={() => { setOpenMenu(null); navigate("/messages"); }}
              className="text-sm text-emerald-600 hover:underline"
            >
              Tout voir
            </button>
          </div>
          <div className="max-h-80 overflow-auto divide-y divide-border">
            {messages.map((m) => (
              <Item key={m.id} onClick={() => { setOpenMenu(null); navigate("/messages"); }}>
                <div className="h-9 w-9 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center">
                  <MessageCircle className="h-4 w-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">{m.from}</p>
                  <p className="text-xs text-muted-foreground truncate">{m.preview}</p>
                </div>
                <span className="text-[11px] text-muted-foreground">{m.time}</span>
              </Item>
            ))}
          </div>
        </div>
      )}

      {/* 👤 Profile */}
      <IconBtn title="Profil" onClick={() => setOpenMenu(openMenu === "profile" ? null : "profile")}>
        <UserRound className="h-5 w-5" />
      </IconBtn>

      {openMenu === "profile" && (
        <div className="absolute right-0 top-12 z-30 w-80 overflow-hidden rounded-xl border border-border bg-popover shadow-xl">
          <div className="px-4 py-3 border-b border-border">
            <h4 className="font-semibold">Paramètres</h4>
            <p className="text-xs text-muted-foreground">Étudiant</p>
          </div>

          <div className="py-2">
            {/* Profil étudiant -> /dashboard?tab=profile */}
            <Item onClick={() => { setOpenMenu(null); navigate("/dashboard?tab=profile"); }}>
              <User2 className="h-4 w-4 text-emerald-600" />
              <span>Profil étudiant</span>
              <ChevronRight className="ml-auto h-4 w-4 text-muted-foreground" />
            </Item>

            {/* Mes candidatures -> /dashboard?tab=applications */}
            <Item onClick={() => { setOpenMenu(null); navigate("/dashboard?tab=applications"); }}>
              <ClipboardList className="h-4 w-4 text-emerald-600" />
              <span>Mes candidatures</span>
              <ChevronRight className="ml-auto h-4 w-4 text-muted-foreground" />
            </Item>

            {/* ❌ تمت إزالة Notifications من هذا المينيو */}

            {/* Préférences -> /user-preferences */}
            <Item onClick={() => { setOpenMenu(null); navigate("/user-preferences"); }}>
              <Settings className="h-4 w-4 text-emerald-600" />
              <span>Préférences</span>
              <ChevronRight className="ml-auto h-4 w-4 text-muted-foreground" />
            </Item>
          </div>

          <div className="border-t border-border">
            <Item onClick={() => { setOpenMenu(null); navigate("/login"); }}>
              <LogOut className="h-4 w-4 text-red-500" />
              <span className="text-red-600">Déconnexion</span>
            </Item>
          </div>
        </div>
      )}
    </div>
  );
}
