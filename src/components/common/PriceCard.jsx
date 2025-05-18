import React from 'react';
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
            }

            try {
                const res = await axiosSecure.post('/subscription/checkout', payload);
                console.log(res)
                if (res) {
                    toast.success(res?.data?.message)
                    window.location.href = res?.data?.url
                    getUserData();
                }
            } catch (error) {
                toast.success(error?.response?.data?.message)
            }
        }
    }

    return (
        <div className={`p-5 rounded-3xl ${cardStyle} flex flex-col justify-between`}>
            <div className="">
                <p className="font-bold text-lg">{title}</p>

                <SecondTitle>{price}</SecondTitle>

                {highlight && <p className="text-sm text-gray-700 mb-3">{highlight}1</p>}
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
