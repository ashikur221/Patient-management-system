import React from 'react';

const CommonPageWrapper = ({children}) => {
    return (
        <div className='flex flex-col gap-20'>
            {children}
        </div>
    );
};

export default CommonPageWrapper;