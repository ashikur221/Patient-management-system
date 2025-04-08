import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import "../src/assets/fonts/geist/stylesheet.css";
import { RouterProvider } from "react-router-dom";
import router from "./router/router";
import { Bounce, ToastContainer } from "react-toastify";
import PatientProvider from "./providers/PatientProvider";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import AuthProvider from "./providers/AuthProvider";
const queryClient = new QueryClient();

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <ToastContainer
        position="top-right"
        autoClose={4000}
        hideProgressBar={true}
        newestOnTop={false}
        closeOnClick={false}
        closeButton={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="colored"
        transition={Bounce}
      />
      <AuthProvider>
        <PatientProvider>
          <RouterProvider router={router} />
        </PatientProvider>
      </AuthProvider>

    </QueryClientProvider>


  </StrictMode>
);
