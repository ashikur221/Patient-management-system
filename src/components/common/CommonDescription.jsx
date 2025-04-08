import React from 'react';

const CommonDescription = ({children}) => {
    return (
        <p className="text-gray-500 text-[14px] md:text-[16px] lg:text-[24px]">
            {children}
        </p>
    );
};

export default CommonDescription;