import { JSX, useContext } from "react";
import { AuthContext } from "./AuthContext";
import { Navigate } from "react-router-dom";
import { hasPermission } from "./permissions";

export default function PermissionRoute({
  permission,
  children,
}: {
  permission: string;
  children: JSX.Element;
}) {
  const { user } = useContext(AuthContext);

    if (user === null) {
    return <div>Loading...</div>;
  }
  
  if (!user || !hasPermission(user.role, permission)) {
    return <Navigate to="/" replace />;
  }

  return children;
}
