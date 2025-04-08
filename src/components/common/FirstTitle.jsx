import React from 'react';

const FirstTitle = ({children, className}) => {
    return (
        <p className={`${className} text-[20px] md:text-[30px]  xl:text-[64px] font-semibold`}>
            {children}
        </p>
    );
};

export default FirstTitle;