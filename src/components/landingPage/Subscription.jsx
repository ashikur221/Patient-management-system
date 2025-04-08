import React from 'react';
import CommonTitle from '../common/CommonTitle';
import FirstTitle from '../common/FirstTitle';
import SecondTitle from '../common/SecondTitle';

const Subscription = () => {
    return (
        <div>
            {/* section Heading  */}
            <div className='flex flex-col items-center '>
                <CommonTitle className="text-white">
                    Subscription
                </CommonTitle>
                <div className="w-[70%] mx-auto ">
                    <FirstTitle className="text-center ">
                        Choose Your Plan, <br /> Transform Your Practice
                    </FirstTitle>
                </div>
            </div>

            <div className="">
                <div className="">
                    <SecondTitle>
                        Free for student
                    </SecondTitle>
                </div>
            </div>
        </div>
    );
};

export default Subscription;