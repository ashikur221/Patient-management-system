import { AuthContext } from "@/context";
import useAxiosSecure from "@/hooks/useAxiosSecure";
import { useMutation, useQuery } from "@tanstack/react-query";
import axios from "axios";
import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import { toast } from "react-toastify";

const AuthProvider = ({ children }) => {


    const [user, setUserState] = useState(() => {
        const storedUser = localStorage.getItem("user");
        return storedUser ? JSON.parse(storedUser) : null;
    })

    // Function to update both state and localStorage 
    const setUser = (newUser) => {
        if (newUser) {
            localStorage.setItem("user", JSON.stringify(newUser));
        } else {
            localStorage.removeItem("user");
        }
        setUserState(newUser);
    };

    // Get updated user data 
    const getUserData = async () => {
        if (!user?.token) {
            return null; //Return null if no token is present
        }
        try {
            const response = await axios.get(`${import.meta.env.VITE_API_URL}/profile`, {
                headers: {
                    Authorization: `Bearer ${user.token}`,
                },
            });
            const userData = response.data.userdata;
            setUser({
                ...user,
                ...userData,
            })
            return userData; //Explicitly return the fetched user data.
        } catch (error) {
            console.log("Error fetching user data: ", error);
            setUser(null);
            return null;
        }
    };

    const { data: fetchedUser, error, isLoading } = useQuery({
        queryKey: ['userData', user?.id],
        queryFn: getUserData,
        enabled: !!user?.token,
        onError: (err) => {
            console.log("Query Error", err);
        },
    });

    // Logout function 

    

    // Sync localStorage with user state 
    useEffect(() => {
        const syncUserWithLocalStorage = () => {
            const storedUser = localStorage.getItem("user");
            setUserState(storedUser ? JSON.parse(storedUser) : null);
        };

        window.addEventListener("storage", syncUserWithLocalStorage);
        return () => {
            window.removeEventListener("storage", syncUserWithLocalStorage);
        };
    }, [])

    return (
        <AuthContext.Provider value={{ user, setUser, getUserData }}>
            {children}
        </AuthContext.Provider>
    );
};

export default AuthProvider;