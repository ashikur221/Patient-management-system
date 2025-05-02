import React from 'react';
import CommonTitle from '../common/CommonTitle';
import FirstTitle from '../common/FirstTitle';
import SecondTitle from '../common/SecondTitle';
import PriceCard from '../common/PriceCard';
import useAxiosSecure from '@/hooks/useAxiosSecure';
import { useQuery } from '@tanstack/react-query';

const listData = [
    "Number of Patients: ***",
    "Number of Tasks: 5/month",
    "Patient Management: Store basic information such as name, contact details, and medical history.",
    "Task Management: Add, edit, and track up to 5 tasks per month.",
    "Support: Email support available within 24 hours."
]

const Subscription = () => {
    const axiosSecure = useAxiosSecure();
    const { data: plans } = useQuery({
        queryKey: ['plans'],
        queryFn: async () => {
            const res = await axiosSecure.get('/get/plans');
            return res?.data?.data;
        }
    })

    console.log('plans', plans);
    return (
        <div>
            {/* section Heading  */}
            <div className='flex flex-col items-center pb-4 md:pb-10'>
                <CommonTitle className="text-white">
                    Subscription
                </CommonTitle>
                <div className="w-[70%] mx-auto ">
                    <FirstTitle className="text-center ">
                        Choose Your Plan, <br /> Transform Your Practice
                    </FirstTitle>
                </div>
            </div>
            <div className="flex flex-col lg:flex-row gap-5">
                {
                    plans?.map((item, index) => (
                        <PriceCard
                            key={item?.id}
                            title={item?.name}
                            price={`€${item?.price}/month`}
                            listData={[
                                "Number of Patients: 3",
                                "Number of Tasks: 5/month",
                                "Patient Management: Store basic information such as name, contact details, and medical history.",
                                "Task Management: Add, edit, and track up to 5 tasks per month.",
                                "Support: Email support available within 24 hours.",
                            ]}
                            cardStyle={index % 2 === 1 ? "bg-gradient-to-b from-[#024089] to-[#0275d8] text-white" : "bg-[#e6f2ff] text-[#024089]"}
                            btnStyle={index % 2 === 1 ? "bg-primary text-white py-3 px-8" : "bg-white text-[#024089]  py-3 px-8"}
                            textColor={index % 2 === 1 ? "text-white" : 'text-[#7c858c]'}
                            id={item?.id}
                        />
                    ))
                }
                {/* <PriceCard
                    title="Basic Plan"
                    price="Free for student"
                    listData={[
                        "Number of Patients: ***",
                        "Number of Tasks: 5/month",
                        "Patient Management: Store basic information such as name, contact details, and medical history.",
                        "Task Management: Add, edit, and track up to 5 tasks per month.",
                        "Support: Email support available within 24 hours.",
                    ]}
                    cardStyle="bg-[#e6f2ff]"
                    btnStyle="bg-primary text-white  py-3 px-8"
                />



                <PriceCard
                    title="Premium Plan"
                    price="€59/Annual plan"
                    highlight="Only €4.92 per month when you choose annual billing"
                    listData={[
                        "Number of Patients: ***",
                        "Number of Tasks: 5/month",
                        "Patient Management: Store basic information such as name, contact details, and medical history.",
                        "Task Management: Add, edit, and track up to 5 tasks per month.",
                        "Support: Email support available within 24 hours.",
                    ]}

                    cardStyle="bg-[#e6f2ff]"
                    btnStyle="bg-[#024089] text-white  py-3 px-8"
                /> */}

            </div>
        </div>
    );
};

export default Subscription;