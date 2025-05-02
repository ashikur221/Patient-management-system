import Layout from "@/layout/Layout";
import MainLayout from "@/layout/MainLayout";
import About from "@/pages/about/About";
import Contact from "@/pages/contact/Contact";
import FAQ from "@/pages/faq/FAQ";
import Home from "@/pages/home/Home";
import LandingPage from "@/pages/landingPage/LandingPage";
import Error from "@/pages/payment/Error";
import Success from "@/pages/payment/Success";
import ProfilePage from "@/pages/profile/ProfilePage";
import UpdatePassword from "@/pages/profile/UpdatePassword";
import ForgetPassword from "@/pages/resetPassword/ForgetPassword";
import PasswordOTP from "@/pages/resetPassword/PasswordOTP";
import ResetPassword from "@/pages/resetPassword/ResetPassword";
import SignIn from "@/pages/signIn/SignIn";
import SignUp from "@/pages/signUp/SignUp";
import OTPVerification from "@/pages/verifyOTP/OTPVerification";
import PrivateRoute from "@/routes/PrivateRoute";
import { createBrowserRouter } from "react-router-dom";

const router = createBrowserRouter([
  {
    path: "/signup",
    element: <SignUp />
  },
  {
    path: "/signin",
    element: <SignIn />
  },
  {
    path: "/payment-success",
    element: <Success/>
  },

  {
    path: "/payment-failed",
    element: <Error/>
  },

  {
    path: "/",
    element: <MainLayout/>,
    children: [
      {
        path: "/",
        element: <LandingPage />
      },
      {
        path: '/about',
        element: <About />
      },
      {
        path: '/contact',
        element: <Contact />
      },
      {
        path: '/faq',
        element: <FAQ />
      },
    ]
  },

  {
    path: "/otp-verify",
    element: <OTPVerification />
  },
  {
    path: "/forget-password",
    element: <ForgetPassword />
  },
  {
    path: "/password-reset-otp",
    element: <PasswordOTP />
  },
  {
    path: "/reset-password",
    element: <ResetPassword />
  },
  {
    path: "/home",
    element: <Layout />,
    children: [
      {
        path: "/home",
        element: <PrivateRoute><Home /></PrivateRoute>
      },
      {
        path: "profile",
        element: <ProfilePage />
      },
      {
        path: "update-password",
        element: <UpdatePassword />
      }
    ],
  },

]);

export default router;
