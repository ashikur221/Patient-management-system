import React, { useState } from 'react';
import OTPInput from 'otp-input-react';
import { getItem, removeItem } from '@/lib/LocalStorage';
import useAxiosPublic from '@/hooks/useAxiosPublic';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
import errorResponse from '@/lib/HandleError';

const OTPVerification = () => {
    const [OTP, setOTP] = useState('');
    const [loading, setLoading]=useState(false);
    const [resendloading, setResendLoading]=useState(false);
    const axiosPublic = useAxiosPublic();
    const navigate = useNavigate();

    const handleSubmit = async() => {
        const email = getItem("email")
        const payload = {email, otp:OTP};
       
        try {
            setLoading(true);
            const res = await axiosPublic.post("/verify/registration", payload);
            if(res){
                toast.success(res?.data?.message);
                setTimeout(()=>{
                    removeItem("email");
                    navigate('/home');
                })
            }
        } catch (error) {
            const errorMessage = errorResponse(error);
            toast.error(errorMessage);
        }finally{
            setLoading(false);
        }
    };

    const resendOTP = async() => {
        const email = getItem("email")
        const payload = {email};
       
        try {
            setResendLoading(true);
            const res = await axiosPublic.post("/resend/registration/otp", payload);
            if(res){
                toast.success(res?.data?.message);               
            }
        } catch (error) {
            const errorMessage = errorResponse(error);
            toast.error(errorMessage);
        }finally{
            setResendLoading(false);
        }
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
            <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-md">
                <h2 className="text-2xl font-semibold text-center mb-4">OTP Verification</h2>
                <p className="text-gray-600 text-center mb-6">Enter the 4-digit OTP sent to your email.</p>
                
                {/* OTP Input Field */}
                <div className="flex justify-center mb-6">
                    <OTPInput
                        value={OTP}
                        onChange={setOTP}
                        autoFocus
                        OTPLength={4}
                        otpType="number"
                        disabled={false}
                        secure
                        inputStyles={{
                            width: '3.5rem', // Width of each input field
                            height: '3.5rem', // Height of each input field
                            margin: '0 0.5rem', // Space between inputs
                            fontSize: '1.5rem', // Font size
                            borderRadius: '0.5rem', // Rounded corners
                            border: '2px solid #d1d5db', // Border color
                            textAlign: 'center', // Center text
                            outline: 'none', // Remove default outline
                        }}
                        focusStyles={{
                            border: '2px solid #3b82f6', // Focus border color
                            boxShadow: '0 0 0 3px rgba(59, 130, 246, 0.5)', // Focus shadow
                        }}
                    />
                </div>

                {/* Display the OTP value */}
                <div className="text-center mb-6">
                    <p className="text-gray-700">
                        <span className="font-semibold">Entered OTP:</span> {OTP}
                    </p>
                </div>

                {/* Submit Button */}
                <button
                    onClick={handleSubmit}
                    className="w-full bg-primary text-white py-3 rounded-3xl hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                >
                    {loading ? "Submitting...":"Submit OTP"}
                </button>

                {/* Resend OTP Button (without timer) */}
                <div className="text-center mt-4">
                    <button
                        onClick={() => resendOTP()}
                        className="text-blue-500 hover:text-blue-600 focus:outline-none"
                    >
                        {resendloading ? "Resending...":"Resend OTP"}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default OTPVerification;