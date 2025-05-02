import { useState } from "react";
import { LuUserPen } from "react-icons/lu";
import { CiMail } from "react-icons/ci";
import { TbLockPassword } from "react-icons/tb";
import { BiHide, BiShow } from "react-icons/bi";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import useAxiosPublic from "@/hooks/useAxiosPublic";
import { toast } from "react-toastify";
import errorResponse from "@/lib/handleError";
import { useAuth } from "@/hooks/useAuth";
import Swal from "sweetalert2";

const SignInForm = () => {
    const { register, handleSubmit, reset, formState: { errors } } = useForm();
    const [show, setShow] = useState(false);
    const axiosPublic = useAxiosPublic();
    const [loading, setLoading] = useState(false);

    const auth = useAuth();
    const { user, setUser } = auth;
    const navigate = useNavigate();
    console.log(user?.payment_status)

    const onSubmit = async (data) => {
        try {

            setLoading(true);
            const res = await axiosPublic.post("/login", data);
            console.log(res);
            if (res) {
                toast.success(res?.data?.message)
                // get user and token 
                const userCredential = {
                    ...res?.data?.userData,
                    token: res?.data?.token
                }

                setUser(userCredential);

                // if (res?.data?.userData?.payment_status == "succeeded") {
                //     setTimeout(() => {
                //         navigate("/home")
                //     })

                // } 
                // else {
                //     navigate("/");
                //     Swal.fire({
                //         position: "center",
                //         icon: "error",
                //         title: "Select a Plan to Continue",
                //         showConfirmButton: false,
                //         timer: 1500
                //       });
                // }
                setTimeout(() => {
                    navigate("/")
                })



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
        <div className="flex justify-center items-center">
            <div className="bg-white p-6 rounded-lg lg:w-[400px] w-[600px] border border-primary">
                <h2 className="text-4xl font-bold text-center text-primary">Sign In</h2>
                <p className="text-center text-gray-500 mb-4 text-sm mt-2">
                    New user? <span className="text-primary font-bold cursor-pointer">
                        <Link to={'/signup'}> Create an account</Link>
                    </span>
                </p>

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

                    <div className="relative">
                        <input
                            type={`${show ? "text" : "password"}`}
                            name="password"
                            placeholder="Create Password"
                            {...register('password')}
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
                        {loading ? "Signin..." : "Sign In"}
                    </button>
                </form>
                <p className="text-center mt-4 text-xs text-gray-500 py-5">New User?</p>
                <Link to={'/signup'}>
                    <button className="w-full mt-2 py-2 border rounded-3xl text-primary font-bold hover:bg-blue-100">
                        Sign Up
                    </button>
                </Link>
                <Link to={"/forget-password"}>
                    <p className="text-center mt-4 text-xs text-gray-500 py-5">Forget Password?</p>
                </Link>

            </div>
        </div>
    );
};

export default SignInForm;
