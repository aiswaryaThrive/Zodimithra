import { useSelector } from "react-redux";
import { Navigate, Outlet, useLocation } from "react-router-dom";
import type { RootState } from "@/store";

const ProtectedRoute = () => {
  const {  user } = useSelector((state: RootState) => state.auth);
  const location = useLocation();

  if (!user?.token) return <Navigate to="/login" replace />;

  const pathname = location.pathname;
  const userRole = user?.role;



  // Only restrict actual astrologer dashboard routes

    if (userRole === "customer") {
      return <Navigate to="/home" replace />;
    }
  

  console.log("userRole",userRole);
  console.log("pathname",pathname);


  return <Outlet />;
};

export default ProtectedRoute;
