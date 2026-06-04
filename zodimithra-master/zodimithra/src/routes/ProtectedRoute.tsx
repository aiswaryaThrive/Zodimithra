import { useSelector } from "react-redux";
import { Navigate, Outlet } from "react-router-dom";
import type { RootState } from "@/store";
import { useGetUserDetailsQuery } from "@/store/profile/api/profile-api";
import { useEffect, useRef } from "react";

const FIVE_MINUTES = 5 * 60 * 1000;

const ProtectedRoute = () => {
  const { user } = useSelector((state: RootState) => state.auth);

  const { refetch } = useGetUserDetailsQuery(undefined, {
    skip: !user?.token,
    pollingInterval: FIVE_MINUTES,
  });

  // Re-validate token immediately when PWA comes back to foreground
  const lastHiddenAt = useRef<number | null>(null);
  useEffect(() => {
    if (!user?.token) return;
    const onVisibilityChange = () => {
      if (document.visibilityState === "hidden") {
        lastHiddenAt.current = Date.now();
      } else if (document.visibilityState === "visible") {
        const hiddenMs = lastHiddenAt.current ? Date.now() - lastHiddenAt.current : 0;
        // Only re-check if app was hidden for more than 1 minute
        if (hiddenMs > 60_000) refetch();
      }
    };
    document.addEventListener("visibilitychange", onVisibilityChange);
    return () => document.removeEventListener("visibilitychange", onVisibilityChange);
  }, [user?.token, refetch]);

  // If not logged in at all, go to login
  if (!user?.token) return <Navigate to="/login" replace />;

  // If logged in but onboarding not completed, redirect to onboarding
  const isOnboardingCompleted =
    user.onboarding_completed === true ||
    localStorage.getItem("onboardingCompleted") === "true";

  if (!isOnboardingCompleted) {
    return <Navigate to="/onboarding/language" replace />;
  }

  return <Outlet />;
};

export default ProtectedRoute;
