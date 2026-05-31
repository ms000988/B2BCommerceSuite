import { ReactNode, useContext } from "react";
import { Navigate } from "react-router-dom";
import { AuthContext } from "./AuthContext";

interface Props {
  children: ReactNode;
}

export default function AdminRoute({ children }: Props) {
  const { user } = useContext(AuthContext);
  if (!user || user.role !== "Admin") return <Navigate to="/" replace />;
  return <>{children}</>;
}
