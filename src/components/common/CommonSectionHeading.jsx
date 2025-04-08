import React from 'react';
import CommonTitle from './CommonTitle';
import FirstTitle from './FirstTitle';

const CommonSectionHeading = ({title,description}) => {
    return (
        <div className='flex flex-col items-center '>
            <CommonTitle className="text-white">
                {title}
            </CommonTitle>
            <div className="w-[70%] mx-auto ">
                <FirstTitle className="text-center ">
                   {description}
                </FirstTitle>
            </div>
        </div>
    );
};

export default CommonSectionHeading;