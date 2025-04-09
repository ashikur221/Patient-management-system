import CommonPageWrapper from '@/components/common/CommonPageWrapper';
import LandingNav from './LandingNav';
import Banner from '@/components/landingPage/Banner';
import Why from '@/components/landingPage/Why';
import Subscription from '@/components/landingPage/Subscription';
import EmpowerCard from '@/components/common/EmpowerCard';
import { ScrollRestoration } from 'react-router-dom';

const LandingPage = () => {
    return (
        <CommonPageWrapper>
            <ScrollRestoration/>
            <div className="">
                <Banner />
            </div>

            <div className="">
                <Why />
            </div>
            <div className="">
                <Subscription />
            </div>
            <EmpowerCard/>
        </CommonPageWrapper>
    );
};

export default LandingPage;