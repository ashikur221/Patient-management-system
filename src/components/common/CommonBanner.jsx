import React from 'react';

const CommonBanner = ({title, breadcrumb}) => {
    return (
        <div className="bg-gradient-to-r from-[#eaf4ff] via-white to-[#d6eaff] pt-32 pb-10 md:py-40 text-center">
            <h1 className="text-3xl sm:text-4xl font-bold text-[#003366]">{title}</h1>
            <p className="text-sm sm:text-base text-gray-600 mt-2">{breadcrumb}</p>
        </div>
    );
};

export default CommonBanner;