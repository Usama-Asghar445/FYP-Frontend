import { Navigate } from "react-router-dom";
import { useGetUser } from "../../hooks/auth/useGetUser";

const roleRedirectMap = {
  Author: "/author",
  Editor: "/editor",
  "Associate Editor": "/associate-editor",
  Reviewer: "/reviewer",
  "Editor in Chief": "/chief-editor",
  Admin: "/admin-system"
};

const PublicGuard = ({ children }) => {
  const { user, loading } = useGetUser();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-sm text-gray-500 font-medium animate-pulse">Checking authentication...</div>
      </div>
    );
  }

  // If user is already logged in, redirect them away from public auth pages
  if (user) {
    return <Navigate to={roleRedirectMap[user.role] || "/"} replace />;
  }

  return children;
};

export default PublicGuard;
