import useAxiosPublic from '@/hooks/useAxiosPublic';
import errorResponse from '@/lib/HandleError';
import { setItem } from '@/lib/LocalStorage';
import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { CiMail } from 'react-icons/ci';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

const ForgetPassword = () => {
    const [loading, setLoading] = useState(false);
    const { register, handleSubmit, reset, formState: { errors } } = useForm();
    const navigate = useNavigate();
    const axiosPublic = useAxiosPublic();
    const onSubmit = async (data) => {

        try {

            setLoading(true);
            const res = await axiosPublic.post("/forgot-password", data);
            console.log(res);
            if (res) {
                setItem("email", data?.email)
                toast.success(res?.data?.message)
                navigate('/password-reset-otp')
            } else {
                toast.error("The provided email is not found.")
            }
            setLoading(false);
        } catch (error) {
            setLoading(false);
            const errorMessage = errorResponse(error);
            toast.error("The provided email is not found.");
        } finally {
            setLoading(false);
        }

        reset();
    };
    return (
        <div>
            <div className="flex justify-center items-center min-h-screen">
                <div className="bg-white p-6 rounded-lg lg:w-[400px] w-[600px] border border-primary">
                    <h2 className="text-4xl font-bold text-center text-primary my-10">Forget Password</h2>

                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                        <div className="relative">
                            <input
                                type="email"
                                name="email"
                                placeholder="Email Address"
                                {...register('email')}
                                className="w-full px-10 py-2 border border-red-300 rounded-xl bg-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-400"
                            />
                            <CiMail className="absolute top-3 left-3 text-lg" />
                        </div>
                        <button
                            type="submit"
                            className="w-full bg-primary text-white py-2 rounded-3xl hover:bg-blue-900"
                        >
                            {loading ? "Sending..." : "Send OTP"}
                        </button>
                    </form>
                    <p className="text-center mt-4 text-xs text-gray-500 py-5">New User?</p>
                    <Link to={'/signup'}>
                        <button className="w-full mt-2 py-2 border rounded-3xl text-primary font-bold hover:bg-blue-100">
                            Sign Up
                        </button>
                    </Link>


                </div>
            </div>
        </div>
    );
};

export default ForgetPassword;