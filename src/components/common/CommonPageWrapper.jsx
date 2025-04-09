import React from 'react';

const CommonPageWrapper = ({children}) => {
    return (
        <div className='space-y-10 md:space-y-32 w-11/12 mx-auto'>
            {children}
        </div>
    );
};

export default CommonPageWrapper;