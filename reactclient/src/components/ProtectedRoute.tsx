import { Navigate } from "react-router-dom";

interface ProtectedRouteProps {
    authenticated: boolean;
    children: React.ReactNode;
    redirectPath?: string;
}

function ProtectedRoute({authenticated, children , redirectPath = '/'} : ProtectedRouteProps) {
    if (!authenticated) {
        return <Navigate to={redirectPath} replace />;
    }

    return children;
};

export default ProtectedRoute;