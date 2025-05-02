import CommonPageWrapper from '@/components/common/CommonPageWrapper';
import LandingNav from './LandingNav';
import Banner from '@/components/landingPage/Banner';
import Why from '@/components/landingPage/Why';
import Subscription from '@/components/landingPage/Subscription';
import EmpowerCard from '@/components/common/EmpowerCard';
import { ScrollRestoration, useLocation } from 'react-router-dom';
import { useEffect, useRef } from 'react';

const LandingPage = () => {

    const subscriptionRef = useRef(null);
    const location = useLocation();

    useEffect(() => {
        if (location.hash === '#subscription' && subscriptionRef.current) {
            subscriptionRef.current.scrollIntoView({ behavior: 'smooth' });
        }
    }, [location]);


    return (
        <CommonPageWrapper>
            <ScrollRestoration />
            <div className="">
                <Banner />
            </div>

            <div className="">
                <Why />
            </div>
            <div className="" ref={subscriptionRef} id="subscription">
                <Subscription />
            </div>
            <EmpowerCard />
        </CommonPageWrapper>
    );
};

export default LandingPage;