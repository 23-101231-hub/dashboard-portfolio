import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { DataProvider } from "../../context/DataContext";
import Loader from "../loader/Loader";

export default function ProtectedRoute() {
  const { admin, checking } = useAuth();
  const location = useLocation();

  if (checking) return <Loader text="Checking your session" />;
  if (!admin) return <Navigate to="/login" replace state={{ from: location.pathname + location.search }} />;

  return (
    <DataProvider>
      <Outlet />
    </DataProvider>
  );
}
