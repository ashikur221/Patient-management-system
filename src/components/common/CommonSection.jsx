import React from 'react';
import SecondTitle from './SecondTitle';
import CommonDescription from './CommonDescription';
import CommonBtn from './CommonBtn';
import { Link } from 'react-router-dom';

const CommonSection = ({ title, description, img, reverse = false, btn = false }) => {
    return (
        <div className={`flex flex-col gap-10 ${reverse ? 'md:flex-row-reverse' : 'md:flex-row'} justify-between items-center`}>
            <div className="w-full md:w-1/2">
                <SecondTitle>
                    {title}
                </SecondTitle>
                <CommonDescription>
                    {description}
                </CommonDescription>
                {
                    btn &&
                    <Link className='flex justify-center md:justify-start' to={'/about'}>
                        <CommonBtn className="px-12 py-2 bg-primary text-white mt-5">
                            Learn More
                        </CommonBtn>
                    </Link>
                }
            </div>
            <div className="w-full md:w-1/2">
                <img src={img} alt="" />
            </div>
        </div>
    );
};

export default CommonSection;