import CommonBanner from '@/components/common/CommonBanner';
import CommonPageWrapper from '@/components/common/CommonPageWrapper';
import EmpowerCard from '@/components/common/EmpowerCard';
import React from 'react';
import { MdEmail } from "react-icons/md";
import { FaPhoneAlt, FaPhoneVolume } from 'react-icons/fa';
import { FaLocationDot } from "react-icons/fa6";
import FirstTitle from '@/components/common/FirstTitle';
import ContactForm from '@/components/contact/ContactForm';
import { ScrollRestoration } from 'react-router-dom';

const Contact = () => {
    return (
        <div>
            <div className='-mt-32'>
                <ScrollRestoration/>
                <CommonBanner
                    title={'Contact Us'}
                    breadcrumb={'Home > Contact Us'}
                />
            </div>
            <CommonPageWrapper>

                <div className="flex flex-col md:flex-row justify-between items-center gap-8 md:gap-20 mt-8 md:mt-32">
                    <div className="w-full md:w-[60%] text-center md:text-left">
                        <FirstTitle className={'mb-5'}>
                            Have any question? <br />
                            feel free to contact with us
                        </FirstTitle>
                        <ContactForm />
                    </div>
                    <div className="space-y-5 md:w-[40%]">
                        {/* Phone */}
                        {/* <div className="flex gap-4 sm:gap-6 items-start">
                            <div className="bg-primary text-white rounded-full min-w-12 min-h-12 flex justify-center items-center flex-shrink-0">
                                <FaPhoneAlt />
                            </div>
                            <div className="flex-1">
                                <p className="text-gray-500">CALL US FOR INTIMATE SUPPORT</p>
                                <p className="text-primary font-semibold">666-888-0000</p>
                            </div>
                        </div> */}

                        {/* Email */}
                        <div className="flex gap-4 sm:gap-6 items-start">
                            <div className="bg-primary text-white rounded-full min-w-12 min-h-12 flex justify-center items-center flex-shrink-0">
                                <MdEmail />
                            </div>
                            <div className="flex-1">
                                <p className="text-gray-500">SEND US EMAIL FOR INQUIRY</p>
                                <p className="text-primary font-semibold">electrico@gmail.com</p>
                            </div>
                        </div>

                        {/* Address */}
                        {/* <div className="flex gap-4 sm:gap-6 items-start">
                            <div className="bg-primary text-white rounded-full min-w-12 min-h-12 flex justify-center items-center flex-shrink-0">
                                <FaLocationDot />
                            </div>
                            <div className="flex-1">
                                <p className="text-gray-500">OUR ADDRESS</p>
                                <p className="text-primary font-semibold">
                                    123 HealthTech Avenue, Suite 400 City, State, ZIP Code, Country
                                </p>
                            </div>
                        </div> */}
                    </div>

                </div>

                <EmpowerCard />
            </CommonPageWrapper>
        </div>
    );
};

export default Contact;