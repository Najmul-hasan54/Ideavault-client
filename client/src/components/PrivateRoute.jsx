import { Navigate } from "react-router-dom";

import useAuth from "../hooks/useTheme";

export default function PrivateRoute({ children }) {
  const { user } = useAuth();

  if (!user) {
    return <Navigate to="/login" />;
  }

  return children;
}