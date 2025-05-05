import { useAuth } from "@/hooks/useAuth";
import { Navigate, useLocation, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

const PrivateRoute = ({ children }) => {
    const { user } = useAuth();
    const navigate = useNavigate();

    const location = useLocation();

    // Check if the user is authenticated

    // If authenticated, render the children
    // && user?.payment_status === "succeeded"
    if (user?.status === "active") {
        return children;
    } else {
        Swal.fire({
            title: "You need to purchase a plan to continue",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            confirmButtonText: "Yes"
        }).then((result) => {
            if (result.isConfirmed) {
                navigate('/#subscription'); 
            }
        });
    }

    // If not authenticated, redirect to the home route
    return <Navigate to="/" state={{ from: location }} replace />;
};

export default PrivateRoute;