import React from 'react';

const CommonTitle = ({children, className}) => {
    return (
        <span className={`${className} bg-primary text-[10px] md:text-lg rounded-3xl px-4 py-1`}>
            {children}
        </span>
    );
};

export default CommonTitle;