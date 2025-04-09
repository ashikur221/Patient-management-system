import React, { useState } from 'react';
import { FaChevronDown, FaChevronRight } from 'react-icons/fa';
const faqs = [
    {
        question: 'How does DoDoc help me find new clients?',
        answer:
            'DoDoc connects professionals with people actively seeking help by surfacing your profile when your services match their needs.',
    },
    {
        question: 'How do I manage my appointments?',
        answer:
            'You can manage appointments through the dashboard. Set your availability, confirm bookings, and send reminders easily.',
    },
    {
        question: 'Is there a fee to join?',
        answer:
            'No. Signing up and creating a profile is free. We only charge a small commission on confirmed bookings.',
    },
    {
        question: 'How secure is the platform for document sharing?',
        answer:
            'All documents are encrypted end-to-end using industry-standard AES-256 encryption, ensuring complete confidentiality.',
    },
];

const FaqSection = () => {
    const [activeIndex, setActiveIndex] = useState(null);

    const toggleFaq = (index) => {
        setActiveIndex(prevIndex => (prevIndex === index ? null : index));
    };

    return (
        <div className=" px-4 md:w-[70%] mx-auto space-y-4 mt-5 md:mt-20">
            {faqs.map((item, index) => (
                <div
                    key={index}
                    className={`bg-[#e6f2ff] transition-all duration-300 overflow-hidden rounded-2xl px-6 pt-4 pb-4 cursor-pointer`}
                    onClick={() => toggleFaq(index)}
                >
                    <div className="flex items-center justify-between">
                        <p className="font-medium flex items-start">
                            <span className="mr-3 ">•</span>
                            {item.question}
                        </p>
                        {activeIndex === index ? (
                            <FaChevronDown className="text-sm mt-1" />
                        ) : (
                            <FaChevronRight className="text-sm mt-1" />
                        )}
                    </div>

                    <div
                        className={`transition-all duration-300 ease-in-out grid ${activeIndex === index ? 'grid-rows-[1fr] opacity-100 mt-3' : 'grid-rows-[0fr] opacity-0 mt-0'
                            }`}
                    >
                        <div className="overflow-hidden text-sm text-gray-600 leading-relaxed">
                            {item.answer}
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default FaqSection;
