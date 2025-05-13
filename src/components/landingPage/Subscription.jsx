import React from 'react';
import CommonTitle from '../common/CommonTitle';
import FirstTitle from '../common/FirstTitle';
import SecondTitle from '../common/SecondTitle';
import PriceCard from '../common/PriceCard';
import useAxiosSecure from '@/hooks/useAxiosSecure';
import { useQuery } from '@tanstack/react-query';
import { GridLoader } from 'react-spinners';

const listData = [
    "Number of Patients: ***",
    "Number of Tasks: 5/month",
    "Patient Management: Store basic information such as name, contact details, and medical history.",
    "Task Management: Add, edit, and track up to 5 tasks per month.",
    "Support: Email support available within 24 hours."
]

const Subscription = () => {
    const axiosSecure = useAxiosSecure();
    const { data: plans, isLoading } = useQuery({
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
            {
                isLoading ? <div className=" flex justify-center items-center">
                    <GridLoader color="#003469" />
                </div> :
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
                        {
                            plans?.map((item, index) => {
                                let listItems = [];
                                if (item?.id === 3) {
                                    listItems = [
                                        "CHF 0.– / for medical students",
                                        "You're just getting started – welcome!",
                                        "DoDoc gives you full access to everything you need during your clinical rotations.",
                                        "Perfect for students who want to stay organized and collect their first Stethoscope Points.",
                                        "➡️This plan is free for verified medical students.",
                                        "Please complete a quick verification to activate your student access.",
                                        "Start strong – it’s only the beginning."
                                    ]
                                } else if (item?.id === 1) {
                                    listItems = [
                                        "CHF 9.90 / month",
                                        "Monthly subscription – can be cancelled at any time (effective at the end of the current billing month)",
                                        "You’re deep in it now: shifts, notes, patient flow.",
                                        "This plan keeps you on track throughout your rotation, with full access every month – for as long as you need it.",
                                        "Stay sharp. Stay organized"

                                    ]
                                } else if (item?.id === 2) {
                                    listItems = [
                                        "CHF 50 / year",
                                        "Annual subscription – save more than 58% compared to the monthly plan",
                                        "You’re not just passing through – this is your zone.",
                                        "For those who live the pace of the emergency ward and want full access without monthly billing.",
                                        "➡️ Only CHF 4.15 per month instead of CHF 9.90",
                                        "➡️ Pay once – stay focused all year",
                                        "✔️ One payment",
                                        "✔️ Full access",
                                        "✔️ Best value",
                                        "DoDoc for those who mean it."

                                    ]
                                }

                                return (
                                    <PriceCard
                                        key={item?.id}
                                        title={item?.name}
                                        price={`€${item?.price}/${item?.duration_months <= 1 ? 'month' : 'year'}`}

                                        listData={listItems}
                                        cardStyle={index % 2 === 1 ? "bg-gradient-to-b from-[#024089] to-[#0275d8] text-white" : "bg-[#e6f2ff] text-[#024089]"}
                                        btnStyle={index % 2 === 1 ? "bg-primary text-white py-3 px-8" : "bg-white text-[#024089]  py-3 px-8"}
                                        textColor={index % 2 === 1 ? "text-white" : 'text-[#7c858c]'}
                                        id={item?.id}
                                    />
                                )
                            })
                        }


                    </div>
            }

        </div>
    );
};

export default Subscription;