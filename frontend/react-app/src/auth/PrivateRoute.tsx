import { ReactNode, useContext } from "react";
import { Navigate } from "react-router-dom";
import { AuthContext } from "./AuthContext";

interface Props {
  children: ReactNode;
}

export default function PrivateRoute({ children }: Props) {
  const { user } = useContext(AuthContext);
  if (!user) return <Navigate to="/login" replace />;
  console.log("USER FROM CONTEXT:", user);
  return <>{children}</>;
}
