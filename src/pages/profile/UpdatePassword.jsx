import { useAuth } from '@/hooks/useAuth';
import useAxiosSecure from '@/hooks/useAxiosSecure';
import errorResponse from '@/lib/HandleError';
import { useMutation } from '@tanstack/react-query';
import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { BiHide, BiShow } from 'react-icons/bi';
import { TbLockPassword } from 'react-icons/tb';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

const UpdatePassword = () => {
    const [loading, setLoading] = useState(false);
    const [show, setShow] = useState(false);
    const { register, handleSubmit, reset, formState: { errors } } = useForm();
    const navigate = useNavigate();
    const axiosSecure = useAxiosSecure();
      const { user, setUser } = useAuth();
    

    const logOutMutation = useMutation({
        mutationFn: async () => {
            const response = await axiosSecure.post("/logout");
            return response.data;
        },
        onSuccess: (response) => {
            // Update the loading toast to a success message
            // toast.success(response.message);
            // navigate('/');
            setUser(null);
        },
        onError: (error) => {
            console.log(error);
            // Safely extract the error message
            const errorMessage =
                error.response?.data?.error || error.message || "Something went wrong, try again later";

            // Update the loading toast to an error message
            toast.error(errorMessage);
        },
    });


    const onSubmit = async (data) => {
        try {
            console.log(data)
            setLoading(true);
            const res = await axiosSecure.post("/update-password", data);

            if (res) {
                toast.success(res?.data?.message)
                logOutMutation.mutate();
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
                    <h2 className="text-4xl font-bold text-center text-primary my-10">Update Password</h2>

                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">

                        <div className="relative">
                            <input
                                type={`${show ? "text" : "password"}`}
                                name="old_password"
                                {...register('old_password')}
                                placeholder="Old Password"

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
                                name="new_password"
                                {...register('new_password')}
                                placeholder="New Password"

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
                            {loading ? "Updating..." : "Update Password"}
                        </button>
                    </form>
                    <div className="flex justify-center">
                        <Link to={'/home/profile'}>
                            <button className='my-5'>Back</button>
                        </Link>
                    </div>


                </div>
            </div>
        </div>
    );
};

export default UpdatePassword;