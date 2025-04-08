import React, { useState } from 'react';
import OTPInput from 'otp-input-react';
import { getItem, removeItem, setItem } from '@/lib/LocalStorage';
import useAxiosPublic from '@/hooks/useAxiosPublic';
import errorResponse from '@/lib/HandleError';
import { toast } from 'react-toastify';
import { Link, useNavigate } from 'react-router-dom';

const PasswordOTP = () => {
    const [OTP, setOTP] = useState('');
    const [loading, setLoading] = useState(false);
    const axiosPublic = useAxiosPublic();
    const navigate = useNavigate();

    const handleSubmit = async () => {
        const email = getItem("email")
        const payload = { email, otp: OTP };
        console.log(payload);
        try {
            setLoading(true);
            const res = await axiosPublic.post("/verify-otp", payload);
            console.log(res);
            if (res) {
                toast.success(res?.data?.message);
                setTimeout(() => {
                    setItem("reset_token", res?.data?.reset_token);
                    navigate('/reset-password');
                })
            }
        } catch (error) {
            const errorMessage = errorResponse(error);
            toast.error("Invalid or expired OTP.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div>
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
                        {loading ? "Submitting..." : "Submit OTP"}
                    </button>

                    <div className="flex justify-center">
                        <Link to={'/forget-password'}>
                            <button className='my-5'>Back</button>
                        </Link>
                    </div>


                </div>
            </div>
        </div>
    );
};

export default PasswordOTP;