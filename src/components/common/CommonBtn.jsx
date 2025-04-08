import React from 'react';

const CommonBtn = ({children, className}) => {
    return (
        
        <button className={`${className} border text-[12px] md:text-[16px] rounded-3xl`}>
            {children}
        </button>
    );
};

export default CommonBtn;