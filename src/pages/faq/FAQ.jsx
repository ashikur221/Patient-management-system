import CommonBanner from '@/components/common/CommonBanner';
import CommonPageWrapper from '@/components/common/CommonPageWrapper';
import CommonTitle from '@/components/common/CommonTitle';
import EmpowerCard from '@/components/common/EmpowerCard';
import FirstTitle from '@/components/common/FirstTitle';
import FaqSection from '@/components/faq/FaqSection';
import { ScrollRestoration } from 'react-router-dom';

const FAQ = () => {
    return (
        <div>
            <ScrollRestoration/>
            <div className='-mt-32'>
                <CommonBanner
                    title={'FAQ'}
                    breadcrumb={'Home > FAQ'}
                />
            </div>
            <CommonPageWrapper>
                {/* section Heading  */}
                <div className='flex flex-col items-center  pb-4 md:pb-10 mt-8 md:mt-32'>
                    <CommonTitle className="text-white">
                        Frequently Asked Questions
                    </CommonTitle>
                    <div className="w-[70%] mx-auto ">
                        <FirstTitle className="text-center ">
                            All Your Dodoc Questions <br />
                            Answered Simply and Quickly
                        </FirstTitle>
                    </div>
                    <FaqSection />
                </div>


                <EmpowerCard />
            </CommonPageWrapper>
        </div>
    );
};

export default FAQ;