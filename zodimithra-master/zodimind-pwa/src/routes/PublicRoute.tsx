import { useSelector } from "react-redux";
import { Navigate, Outlet, useLocation } from "react-router-dom";
import type { RootState } from "@/store";

const PublicRoute = () => {
  const { user } = useSelector((state: RootState) => state.auth); 
  const location = useLocation();
  
  const isOnboardingCompleted = localStorage.getItem("onboardingCompleted") === "true";

  // If user is not logged in, allow access to public routes
  if (!user?.token) {
    return <Outlet />;
  }

  // If user exists but has not completed onboarding
  if (!isOnboardingCompleted) {
    if (!location.pathname.startsWith("/onboarding")) {
      return <Navigate to="/onboarding/1" replace />;
    }
    return <Outlet />;
  }

  // User is logged in and onboarded -> redirect to dashboard
  const dashboardPath = user.role.toLowerCase() === "astrologer" ? "/astrologer-home" : "/home";
  
  if (location.pathname === dashboardPath) {
    // Already at correct path
    return <Outlet />;
  }

  return <Navigate to={dashboardPath} replace />;
};

export default PublicRoute;
