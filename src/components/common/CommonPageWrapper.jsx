import React from 'react';

const CommonPageWrapper = ({children}) => {
    return (
        <div className='space-y-32'>
            {children}
        </div>
    );
};

export default CommonPageWrapper;