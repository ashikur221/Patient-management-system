import LandingNav from '@/pages/landingPage/LandingNav';
import MobileNav from '@/pages/landingPage/MobileNav';
import Footer from '@/shared/footer/Footer';
import React from 'react';
import { Outlet } from 'react-router-dom';

const MainLayout = () => {
    return (
        <div className=''>
            <div className="hidden lg:block bg-gradient-to-r from-[#eaf4ff] via-white to-[#d6eaff] sticky top-0 z-50">
                <LandingNav />
            </div>
            <div className="lg:hidden bg-gradient-to-r from-[#eaf4ff] via-white to-[#d6eaff] sticky top-0 z-50">
                <MobileNav/>
            </div>
            <Outlet />
            <Footer/>
        </div>
    );
};

export default MainLayout;