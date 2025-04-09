import LandingNav from '@/pages/landingPage/LandingNav';
import MobileNav from '@/pages/landingPage/MobileNav';
import Footer from '@/shared/footer/Footer';
import React from 'react';
import { Outlet } from 'react-router-dom';

const MainLayout = () => {
    return (
        <div className='w-11/12 mx-auto'>
            <div className="hidden lg:block">
                <LandingNav />
            </div>
            <div className="lg:hidden">
                <MobileNav/>
            </div>
            <Outlet />
            <Footer/>
        </div>
    );
};

export default MainLayout;