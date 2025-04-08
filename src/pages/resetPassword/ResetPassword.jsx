import useAxiosPublic from '@/hooks/useAxiosPublic';
import errorResponse from '@/lib/HandleError';
import { getItem, setItem } from '@/lib/LocalStorage';
import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { BiHide, BiShow } from 'react-icons/bi';
import { CiMail } from 'react-icons/ci';
import { TbLockPassword } from 'react-icons/tb';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

const ResetPassword = () => {
    const [loading, setLoading] = useState(false);
    const [show, setShow] = useState(false);
    const { register, handleSubmit, reset, formState: { errors } } = useForm();
    const navigate = useNavigate();
    const axiosPublic = useAxiosPublic();
    const onSubmit = async (data) => {

        if (data?.new_password != data?.new_password_confirmation) {
            return toast.error("Password doesn't match")
        }

        try {
            const reset_token = getItem("reset_token")
            const payload = { ...data, reset_token }
            console.log(payload)
            setLoading(true);
            const res = await axiosPublic.post("/reset-password", payload);

            if (res) {
                toast.success(res?.data?.message)
                navigate('/');
            } else {
                toast.error("Something went wrong")
            }
            setLoading(false);
        } catch (error) {
            setLoading(false);
            const errorMessage = errorResponse(error);
            toast.error(errorMessage);
        } finally {
            setLoading(false);
        }

        reset();
    };
    return (
        <div>
            <div className="flex justify-center items-center min-h-screen">
                <div className="bg-white p-6 rounded-lg lg:w-[400px] w-[600px] border border-primary">
                    <h2 className="text-4xl font-bold text-center text-primary my-10">Reset Password</h2>

                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">

                        <div className="relative">
                            <input
                                type={`${show ? "text" : "password"}`}
                                name="new_password"
                                {...register('new_password')}
                                placeholder="Create Password"

                                className="w-full px-10 py-2 border border-red-300 rounded-xl bg-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-400"
                            />
                            <TbLockPassword className="absolute top-3 left-3 text-lg" />
                            {
                                show ?
                                    <BiHide className="absolute top-3 right-3 text-lg" onClick={() => setShow(!show)} />
                                    :
                                    <BiShow className="absolute top-3 right-3 text-lg" onClick={() => setShow(!show)} />
                            }
                        </div>

                        <div className="relative">
                            <input
                                type={`${show ? "text" : "password"}`}
                                name="new_password_confirmation"
                                {...register('new_password_confirmation')}
                                placeholder="Confirm Password"

                                className="w-full px-10 py-2 border border-red-300 rounded-xl bg-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-400"
                            />
                            <TbLockPassword className="absolute top-3 left-3 text-lg" />
                            {
                                show ?
                                    <BiHide className="absolute top-3 right-3 text-lg" onClick={() => setShow(!show)} />
                                    :
                                    <BiShow className="absolute top-3 right-3 text-lg" onClick={() => setShow(!show)} />
                            }
                        </div>
                        <button
                            type="submit"
                            className="w-full bg-primary text-white py-2 rounded-3xl hover:bg-blue-900"
                        >
                            {loading ? "Sending..." : "Reset Password"}
                        </button>
                    </form>
                    <div className="flex justify-center">
                        <Link to={'/password-reset-otp'}>
                            <button className='my-5'>Back</button>
                        </Link>
                    </div>


                </div>
            </div>
        </div>
    );
};

export default ResetPassword;