// src/App.jsx
import { Toaster as Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import AuthProvider from "./providers/AuthProvider";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import DashboardRouter from "./components/DashboardRouter";
import ProtectedRoute from "./components/ProtectedRoute";

// Pages (اللي عندك)
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Opportunities from "./pages/Opportunities";
import Actualites from "./pages/Actualites";
import ArticleDetail from "./pages/ArticleDetail";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";
import PublierOffre from "./pages/PublierOffre";
import GererCandidats from "./pages/GererCandidats";
import PlanifierEntretien from "./pages/PlanifierEntretien";
import NosTarifs from "./pages/NosTarifs";
import CompanyProfile from "./pages/CompanyProfile";
import JobManagement from "./pages/JobManagement";
import NotificationCenter from "./pages/NotificationCenter";
import UserPreferences from "./pages/UserPreferences";
import FAQ from "./pages/FAQ";
import Blog from "./pages/Blog";
import Guides from "./pages/Guides";
import Aide from "./pages/Aide";
import Messages from "./pages/Messages";

// 👇 زِد هاد الصفحة اللي صنعتيها باش تْنشر فرصة عبر الباك
import CreateOpportunity from "./pages/CreateOpportunity";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <AuthProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <div className="min-h-screen flex flex-col">
            <Navbar />
            <main className="flex-1">
              <Routes>
                {/* Public */}
                <Route path="/" element={<Home />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/signup" element={<Register />} />

                {/* Opportunités */}
                <Route
                  path="/opportunities"
                  element={
                    <ProtectedRoute redirectTo="/signup" allowedUserTypes={["student", "company"]}>
                      <Opportunities />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/opportunites"
                  element={
                    <ProtectedRoute redirectTo="/signup" allowedUserTypes={["student", "company"]}>
                      <Opportunities />
                    </ProtectedRoute>
                  }
                />

                {/* Actualités + détail */}
                <Route path="/actualites" element={<Actualites />} />
                <Route path="/actualites/:id" element={<ArticleDetail />} />
                <Route path="/contact" element={<Contact />} />

                {/* Company-only (ديالك القديمة باقية) */}
                <Route
                  path="/publier-offre"
                  element={
                    <ProtectedRoute allowedUserTypes={["company"]}>
                      <PublierOffre />
                    </ProtectedRoute>
                  }
                />

                {/* ✅ Route جديد كيستعمل CreateOpportunity.jsx اللي كيتواصل مع الباك */}
                <Route
                  path="/company/create"
                  element={
                    <ProtectedRoute allowedUserTypes={["company"]}>
                      <CreateOpportunity />
                    </ProtectedRoute>
                  }
                />

                <Route
                  path="/gerer-candidats"
                  element={
                    <ProtectedRoute allowedUserTypes={["company"]}>
                      <GererCandidats />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/planifier-entretien"
                  element={
                    <ProtectedRoute allowedUserTypes={["company"]}>
                      <PlanifierEntretien />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/nos-tarifs"
                  element={
                    <ProtectedRoute allowedUserTypes={["company"]}>
                      <NosTarifs />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/company-profile"
                  element={
                    <ProtectedRoute allowedUserTypes={["company"]}>
                      <CompanyProfile />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/job-management"
                  element={
                    <ProtectedRoute allowedUserTypes={["company"]}>
                      <JobManagement />
                    </ProtectedRoute>
                  }
                />

                {/* Authenticated (any user) */}
                <Route
                  path="/dashboard"
                  element={
                    <ProtectedRoute>
                      <DashboardRouter />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/notification-center"
                  element={
                    <ProtectedRoute>
                      <NotificationCenter />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/user-preferences"
                  element={
                    <ProtectedRoute>
                      <UserPreferences />
                    </ProtectedRoute>
                  }
                />

                {/* Ressources */}
                <Route path="/faq" element={<FAQ />} />
                <Route path="/blog" element={<Blog />} />
                <Route path="/guides" element={<Guides />} />
                <Route path="/aide" element={<Aide />} />

                {/* Messages */}
                <Route
                  path="/messages"
                  element={
                    <ProtectedRoute>
                      <Messages />
                    </ProtectedRoute>
                  }
                />

                {/* 404 */}
                <Route path="*" element={<NotFound />} />
              </Routes>
            </main>
            <Footer />
          </div>
        </BrowserRouter>
      </AuthProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
