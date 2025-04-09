import React from 'react';

const AboutBanner = () => {
    return (
        <div className="bg-gradient-to-r from-[#eaf4ff] via-white to-[#d6eaff] py-40 text-center">
            <h1 className="text-3xl sm:text-4xl font-bold text-[#003366]">About</h1>
            <p className="text-sm sm:text-base text-gray-600 mt-2">Home {">"} About</p>
        </div>
    );
};

export default AboutBanner;