import { usePatientHook } from "@/hooks/usePatientHook";
import FloatingBtn from "@/shared/floatingBtn/FloatingBtn";
import Navbar from "@/shared/navbar/Navbar";
import { useRef } from "react";
import { Outlet } from "react-router-dom";

const Layout = () => {
  const {patients} = usePatientHook();

  return (
    <div className="relative max-h-screen">
      <Navbar  />
      <div className="w-11/12 mx-auto pb-10">
        <Outlet />
      </div>
      <div className="fixed bottom-10 right-12">
        {
          patients?.length > 0 ?
            <FloatingBtn />
            :
            <></>
        }
      </div>
    </div>
  );
};

export default Layout;
