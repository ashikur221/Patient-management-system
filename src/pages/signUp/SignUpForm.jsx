import { useState } from "react";
import img from "../../assets/images/user3.png";
import { LuUserPen } from "react-icons/lu";
import { CiMail } from "react-icons/ci";
import { TbLockPassword } from "react-icons/tb";
import { BiHide, BiShow } from "react-icons/bi";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import useAxiosPublic from "@/hooks/useAxiosPublic";
import errorResponse from "@/lib/HandleError";
import { setItem } from "@/lib/LocalStorage";

const SignUpForm = () => {
    const [imageName, setImageName] = useState("");
    const [show, setShow] = useState(false);
    const [loading, setLoading] = useState(false);
    const [previewImage, setPreviewImage] = useState(null); // State to hold the preview image URL
    const axiosPublic = useAxiosPublic();
    const navigate = useNavigate();

    // Handle image selection
    const handleImageChange = (event) => {
        const file = event.target.files[0];
        if (file) {
            setImageName(file.name);

            // Use FileReader to read the file and set it as the preview image
            const reader = new FileReader();
            reader.onloadend = () => {
                setPreviewImage(reader.result); // Set the preview image URL
            };
            reader.readAsDataURL(file); // Read the file as a data URL
        }
    };

    const handleSubmitData = async (event) => {
        event.preventDefault();
        const form = event.target;

        // Create FormData object
        const formData = new FormData();

        // Append the image file from the input field
        const avatar = form.avatar.files[0];
        if (!avatar) {
            toast.error("Please select an image!");
            return;
        }
        formData.append("avatar", avatar);

        // Append text fields
        formData.append("name", form.name.value);
        formData.append("working_place", form.working_place.value);
        formData.append("email", form.email.value);
        formData.append("password", form.password.value);
        formData.append("password_confirmation", form.password_confirmation.value);

        // Check password confirmation
        if (form.password.value !== form.password_confirmation.value) {
            toast.error("Passwords don't match!");
            return;
        }

        try {
            setLoading(true);

            // Axios post with FormData
            const res = await axiosPublic.post("/register", formData, {
                headers: {
                    "Content-Type": "multipart/form-data"
                }
            });

            if (res) {
                toast.success(res?.data?.message);
                setTimeout(() => {
                    setItem("email", form.email.value);
                    navigate('/signin');
                }, 1000);
            }

        } catch (error) {
            toast.error(error?.response?.data?.error || "Something went wrong, try again later");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex justify-center items-center">
            <div className="bg-white p-6 rounded-lg lg:w-[400px] w-[600px] border border-primary">
                <h2 className="text-4xl font-bold text-center text-primary">Sign Up</h2>
                <p className="text-center text-gray-500 mb-4 text-sm mt-2">
                    Already have an account? <span className="text-primary font-bold cursor-pointer">
                        <Link to={'/signin'}> Login</Link>
                    </span>
                </p>

                <form onSubmit={handleSubmitData} className="space-y-4">

                    <div className="flex flex-col items-center mb-4">
                        <label className="w-32 h-32 bg-gray-200 rounded-full flex items-center justify-center cursor-pointer relative">
                            <input
                                type="file"
                                className="hidden"
                                accept="image/*"
                                name="avatar"
                                onChange={handleImageChange} // Updated onChange handler
                            />
                            <div className="flex flex-col items-center">
                                {/* Use previewImage if available, otherwise fallback to the default image */}
                                <img
                                    src={previewImage || img}
                                    alt="Profile"
                                    id="photo-placeholder-2"
                                    className="w-32 h-32 rounded-full object-cover"
                                />
                            </div>
                        </label>
                        {imageName && <p className="text-sm text-gray-600 mt-2 text-center">{imageName}</p>}
                    </div>

                    <div className="relative">
                        <input
                            type="text"
                            name="name"
                            placeholder="Full Name"
                            className="w-full px-10 py-2 border border-red-300 rounded-xl bg-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-400"
                        />
                        <LuUserPen className="absolute top-3 left-3 text-lg" />
                    </div>

                    <div className="relative">
                        <input
                            type="text"
                            name="email"
                            placeholder="Email Address"
                            className="w-full px-10 py-2 border border-red-300 rounded-xl bg-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-400"
                        />
                        <CiMail className="absolute top-3 left-3 text-lg" />
                    </div>

                    <div className="relative">
                        <input
                            type="text"
                            name="working_place"
                            placeholder="Working Place"
                            className="w-full px-10 py-2 border border-red-300 rounded-xl bg-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-400"
                        />
                        <CiMail className="absolute top-3 left-3 text-lg" />
                    </div>

                    <div className="relative">
                        <input
                            type={`${show ? "text" : "password"}`}
                            name="password"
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
                            name="password_confirmation"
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
                        {loading ? "Signing up..." : "Signup"}
                    </button>
                </form>
                <p className="text-center mt-4 text-xs text-gray-500 py-5">Already have an account?</p>
                <Link to={'/signin'}>
                    <button className="w-full mt-2 py-2 border rounded-3xl text-primary font-bold hover:bg-blue-100">
                        Sign In
                    </button>
                </Link>

            </div>
        </div>
    );
};

export default SignUpForm;