// src/components/DashboardHeaderActions.jsx
import { useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { Bell, MessageCircle, UserRound } from "lucide-react";

export default function DashboardHeaderActions({ userType: userTypeProp }) {
  const navigate = useNavigate();

  // نوع المستخدم: من prop أو من localStorage (student افتراضي)
  const userType = useMemo(
    () => userTypeProp || localStorage.getItem("userType") || "student",
    [userTypeProp]
  );

  // الوجهات حسب النوع
  const TARGETS = {
    student: {
      bell: "/notification-center",
      chat: "/aide",
      profile: "/user-preferences",
    },
    company: {
      bell: "/notification-center",
      chat: "/gerer-candidats",
      profile: "/company-profile",
    },
  };
  const t = TARGETS[userType] || TARGETS.student;

  const Btn = ({ title, onClick, children }) => (
    <button
      type="button"
      title={title}
      onClick={onClick}
      className="relative inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-foreground hover:bg-accent transition"
    >
      {children}
    </button>
  );

  return (
    <div className="flex items-center gap-3">
      <Btn title="Notifications" onClick={() => navigate(t.bell)}>
        <Bell className="h-5 w-5" />
      </Btn>
      <Btn title="Messages" onClick={() => navigate(t.chat)}>
        <MessageCircle className="h-5 w-5" />
      </Btn>
      <Btn title="Profil" onClick={() => navigate(t.profile)}>
        <UserRound className="h-5 w-5" />
      </Btn>
    </div>
  );
}
