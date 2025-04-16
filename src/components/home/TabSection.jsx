import React, { useState } from 'react';
import { usePatientHook } from '@/hooks/usePatientHook';
import { priorities } from '@/lib/data/priorities';
import { TbPointFilled } from 'react-icons/tb';

const TabSection = () => {
    const { handleFilter, clearSearch } = usePatientHook();
    const [activeButton, setActiveButton] = useState(null); // Track the active button ID

    return (
        <div className='flex justify-between'>
            <div className="flex flex-wrap py-5">
                {/* "All" Button */}
                <button
                    onClick={() => {
                        clearSearch();
                        setActiveButton(null); // "All" button is active
                    }}
                    className={`flex md:text-2xl font-semibold items-center py-3 rounded-2xl text-gray-500 hover:bg-secondary hover:text-black px-5 transition-all ${
                        activeButton === null ? 'bg-secondary text-black' : ''
                    }`}
                >
                    <TbPointFilled className="text-[#007cfb] text-3xl" />
                    All
                </button>

                {/* Priority Buttons */}
                {priorities?.map((item) => (
                    <button
                        onClick={() => {
                            handleFilter(item?.id);
                            setActiveButton(item?.id); // Set the active button ID
                        }}
                        key={item?.id}
                        className={`flex md:text-2xl font-semibold items-center py-3 rounded-2xl text-gray-500 hover:bg-secondary hover:text-black px-5 transition-all ${
                            activeButton === item?.id ? 'bg-secondary text-black' : ''
                        }`}
                    >
                        <TbPointFilled style={{ color: item?.colorCode }} className="text-3xl" />
                        {item?.title}
                    </button>
                ))}
            </div>

        </div>
    );
};

export default TabSection;  