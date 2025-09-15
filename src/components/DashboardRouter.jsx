import {useAuth } from '../hooks/useAuth';
import {Navigate } from 'react-router-dom';
import Dashboard from '../pages/Dashboard';
import CompanyDashboard from '../pages/CompanyDashboard';

const DashboardRouter = () => {
  const { user, isLoading } = useAuth();

  // Show loading state while checking authentication
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Chargement de votre dashboard...</p>
        </div>
      </div>
    );
  }

  // Redirect to login if not authenticated
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // Route based on user type
  switch (user.type) {
    case 'student':
      return <Dashboard />;
    case 'company':
      return <CompanyDashboard />;
    default:
      // Fallback for unknown user types
      return <Navigate to="/login" replace />;
  }
};

export default DashboardRouter;