import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function ProtectedRoute({ children, role }) {

    const { user } = useAuth();

    if (!user || !user.token) {
    return <Navigate to="/login" replace />;
    }

    const roles = user.roles ?? [];


    if (role && !roles.includes(role)) {
    return <Navigate to="/" replace />;
    }

    return children;
}
