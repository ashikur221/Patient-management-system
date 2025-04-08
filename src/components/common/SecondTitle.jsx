import React from 'react';

const SecondTitle = ({children, className}) => {
    return (
        <p className={`${className} text-[20px] md:text-[30px]  xl:text-[48px] font-semibold`}>
            {children}
        </p>
    );
};

export default SecondTitle;