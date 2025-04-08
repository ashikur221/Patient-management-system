import { useAuth } from "@/hooks/useAuth";
import { Navigate, useLocation } from "react-router-dom";

const PrivateRoute = ({ children }) => {
    const {user} = useAuth();

    const location = useLocation();

    // Check if the user is authenticated
    
    // If authenticated, render the children
    if (user?.status === "active") {
        return children;
    }

    // If not authenticated, redirect to the home route
    return <Navigate to="/" state={{ from: location }} replace />;
};

export default PrivateRoute;