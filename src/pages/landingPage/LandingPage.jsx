import CommonPageWrapper from '@/components/common/CommonPageWrapper';
import LandingNav from './LandingNav';
import Banner from '@/components/landingPage/Banner';
import Why from '@/components/landingPage/Why';
import Subscription from '@/components/landingPage/Subscription';

const LandingPage = () => {
    return (
        <CommonPageWrapper>
            <Banner/>      
            <Why/>      
            <Subscription/>
        </CommonPageWrapper>
    );
};

export default LandingPage;