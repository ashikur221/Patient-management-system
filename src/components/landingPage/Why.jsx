import React from 'react';
import CommonTitle from '../common/CommonTitle';
import FirstTitle from '../common/FirstTitle';
import img1 from '@/assets/images/why1.png';
import img2 from '@/assets/images/why2.png';
import img3 from '@/assets/images/why3.png';
import keepTrack from '@/assets/images/trackTasks.png';

import SecondTitle from '../common/SecondTitle';
import CommonDescription from '../common/CommonDescription';
import CommonSection from '../common/CommonSection';
import CommonBtn from '../common/CommonBtn';
import { Link } from 'react-router-dom';
const Why = () => {
    return (
        <div className=' space-y-10 md:space-y-24'>
            {/* section Heading  */}
            <div className='flex flex-col items-center  pb-4 md:pb-10'>
                <CommonTitle className="text-white">
                    Why Choose Dodoc
                </CommonTitle>
                <div className="w-[70%] mx-auto ">
                    <FirstTitle className="text-center ">
                        Why Healthcare <br /> Professionals Trust US
                    </FirstTitle>
                </div>
            </div>

            <CommonSection
                title="Keep Track of All Tasks"
                description=" Dodoc is your to-do list designed specifically for doctors. Say goodbye to paper and pencil! Stay organized and keep track of all your tasks with ease. Dodoc helps you efficiently manage your responsibilities."
                img={keepTrack}
                btn={true}
            />

            <CommonSection
                title="Add Tasks Easily and Efficiently"
                description=" Dodoc focuses on efficiency in every aspect. Adding tasks is quick and intuitive, ensuring you can effortlessly stay on top of your workload and focus on what really matters - your patients. "
                img={img2}
                reverse={true}
                btn={true}
            />

            <CommonSection
                title="Progress Bar"
                description="Stay on track with Dodoc’s progress bar feature. It shows you how far you've come with your tasks and how much is left to complete. Always know where you stand and feel motivated to reach your next milestone."
                img={img3}
                btn={true}
            />

            <Link className=' flex justify-center' to={'/about'}>
                <CommonBtn className=" w-1/3 mx-auto py-2 bg-primary text-white mt-5">
                    Learn More
                </CommonBtn>
            </Link>


        </div>
    );
};

export default Why;