import React from 'react';

const CommonBtn = ({children, className}) => {
    return (
        <button className={`${className} border rounded-3xl`}>
            {children}
        </button>
    );
};

export default CommonBtn;