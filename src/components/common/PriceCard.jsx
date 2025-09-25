import React, { useState } from 'react';
import SecondTitle from './SecondTitle';
import CommonBtn from './CommonBtn';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import useAxiosSecure from '@/hooks/useAxiosSecure';
import { toast } from 'react-toastify';
import Swal from 'sweetalert2';
import StudentForm from './StudentForm';

const PriceCard = ({
    title,
    price,
    highlight,
    listData = [],
    buttonText = 'Create your listing',
    cardStyle = '',
    btnStyle = '',
    textColor = 'text-gray-500',
    id
}) => {
    const { user, getUserData } = useAuth();
    const navigate = useNavigate();
    const axiosSecure = useAxiosSecure();
    const [coupon, setCoupon] = useState();


    // const handlePayment = async (id) => {
    //     if (!user) {
    //         navigate('/signin');
    //     } else {

    //         const payload = {
    //             plan_id: id,
    //              : `${window.location.origin}/success`,
    //             cancel_redirect_url: `${window.location.origin}/error`,
    //         }
    //         console.log(payload)

    //         try {
    //             const res = await axiosSecure.post('/subscription/checkout', payload);
    //             console.log(res)
    //             toast.success(res?.data?.message)
    //             // window.location.href = res?.data?.url
    //         } catch (error) {
    //             console.log(error);
    //         }
    //     }
    //     console.log('payment', id)
    // }


    const handlePayment = async (id) => {
        if (!user) {
            navigate('/signin');
        } else {
            const payload = {
                plan_id: id,
                coupon
            }
            console.log(payload)
            setCoupon('');

            // try {
            //     const res = await axiosSecure.post('/subscription/checkout', payload);
            //     console.log(res)
            //     if (res) {
            //         toast.success(res?.data?.message)
            //         window.location.href = res?.data?.url
            //         getUserData();
            //     }
            // } catch (error) {
            //     toast.success(error?.response?.data?.message)
            // }
        }
    }

    return (
        <div className={`p-5 rounded-3xl ${cardStyle} flex flex-col justify-between`}>
            <div className="">
                <p className="font-bold text-lg">{title}</p>


                <SecondTitle>{price}</SecondTitle>
                {
                    id === 1 && (
                        <div className="my-5">
                            <label htmlFor="">Coupon Code : </label>
                            <input
                                onChange={(e) => setCoupon(e.target.value)}
                                type="text" className='bg-white text-black p-2 rounded-3xl' />
                        </div>
                    )
                }

                {id === 2 && (
                    <div className='my-4'>
                        <p
                            className="inline-block px-2 py-1 text-3xl font-bold text-white bg-red-500 rounded-full mb-3"
                        >

                            –58%
                        </p>
                        <div className="my-5">
                            <label htmlFor="">Coupon Code : </label>
                            <input
                                onChange={(e) => setCoupon(e.target.value)}
                                type="text" className='bg-white text-black p-2 rounded-3xl' />
                        </div>
                        <p>(CHF 9.90 × 12 = CHF 118.80 vs. annual CHF 50 → about 58% savings)</p>
                    </div>
                )}

                {highlight && <p className="text-sm text-gray-700 mb-3">{highlight}</p>}
            </div>

            <ul className={`list-disc list-outside ${textColor} space-y-1 mb-6 pl-5`}>
                {listData.map((item, index) => (
                    <li key={index} className="text-left">{item}</li>
                ))}
            </ul>

            <div className="">
                {
                    id === 3 ? <div className="flex justify-center ">


                        <CommonBtn className={btnStyle}>

                            <StudentForm title={buttonText} />
                        </CommonBtn>
                    </div>
                        :
                        <div className="flex justify-center" onClick={() => handlePayment(id)}>

                            <CommonBtn className={btnStyle}>
                                {buttonText}
                            </CommonBtn>

                        </div>
                }
            </div>





        </div>
    );
};

export default PriceCard;
