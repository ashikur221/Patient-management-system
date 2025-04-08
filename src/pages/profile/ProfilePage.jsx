import { useAuth } from '@/hooks/useAuth';
import useAxiosSecure from '@/hooks/useAxiosSecure';
import errorResponse from '@/lib/HandleError';
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';

const ProfilePage = () => {
    const { user, getUserData } = useAuth();
    const axiosSecure = useAxiosSecure();
    const [avatar, setAvatar] = useState(null);

    const [isEditing, setIsEditing] = useState(false);
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        name: user?.name || '',
        email: user?.email || '',
        phone: user?.phone || '',
        working_place: user?.working_place || '',
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        // Add your logic to update the user data (e.g., API call)
        const payload = { name: formData.name, phone: formData.phone, working_place: formData.working_place };
        console.log(payload);
        const toastId = toast.loading('Updating Profile...');

        try {
            setIsEditing(true);
            const res = await axiosSecure.post('/profile/update', payload);
            console.log(res);
            if (res) {
                toast.update(toastId, {
                    render: 'Updated successfully',
                    type: 'success',
                    isLoading: false,
                    autoClose: 3000,
                });
                setIsEditing(false);
                getUserData();
            }
        } catch (error) {
            const errorMessage = errorResponse(error);
            toast.update(toastId, {
                render: errorMessage,
                type: 'error',
                isLoading: false,
                autoClose: 3000,
            });
        } finally {
            setIsEditing(false);
        }

        setIsEditing(false); // Exit edit mode after submission
    };

    const handleAvatarUpload = async () => {
        if (!avatar) {
            toast.error('Please select an avatar to upload.');
            return;
        }

        const formData = new FormData();
        formData.append('avatar', avatar);

        try {
            setLoading(true);
            const res = await axiosSecure.post('/profile/update-avatar', formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                },
            });

            if (res) {
                toast.success(res.data.message);
                getUserData(); // Refresh user data to reflect the updated avatar
            }
        } catch (error) {
            const errorMessage = errorResponse(error);
            toast.error(errorMessage);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-4">
            <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-2xl">
                <h1 className="text-3xl font-bold text-center mb-6">Profile Page</h1>

                {/* User Avatar */}
                <div className="">
                    <div className="flex justify-center mb-6">
                        <label className="cursor-pointer">
                            <img
                                src={avatar ? URL.createObjectURL(avatar) : user?.avatar}
                                alt="User Avatar"
                                className="w-32 h-32 rounded-full object-cover border-4 border-blue-500"
                            />
                            <input
                                type="file"
                                accept="image/*"
                                className="hidden"
                                onChange={(e) => setAvatar(e.target.files[0])}
                            />
                        </label>

                    </div>
                    <div className="flex justify-center mt-4">
                        <button
                            type="button"
                            onClick={handleAvatarUpload}
                            className="bg-primary text-white px-6 py-2 rounded-lg hover:bg-blue-600 transition"
                            disabled={!avatar || loading}
                        >
                            {loading ? 'Uploading...' : 'Update Avatar'}
                        </button>
                    </div>
                </div>


                {/* Display User Data */}
                {!isEditing ? (
                    <div className="space-y-4">
                        <div className="text-center">
                            <p className="text-xl font-semibold">{user?.name}</p>
                            <p className="text-gray-600">{user?.email}</p>
                            <p className="text-gray-600">{user?.phone}</p>
                            <p className="text-gray-600 capitalize">{user?.role}</p>
                            <p className="text-gray-600 capitalize">{user?.working_place}</p>
                            <p className="text-gray-600 capitalize">{user?.status}</p>
                        </div>

                        {/* Edit Button */}
                        <div className="flex justify-center mt-6 gap-10">
                            <Link to={"/home/update-password"}>
                                <button

                                    className="bg-primary text-white px-6 py-2 rounded-lg hover:bg-blue-600 transition"
                                >
                                    Update Password
                                </button>
                            </Link>


                            <button
                                onClick={() => setIsEditing(true)}
                                className="bg-primary text-white px-6 py-2 rounded-lg hover:bg-blue-600 transition"
                            >
                                Edit Profile
                            </button>
                        </div>
                    </div>
                ) : (
                    /* Edit Form */
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label className="block text-gray-700">Name</label>
                            <input
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>

                        <div>
                            <label className="block text-gray-700">Email</label>
                            <input
                                readOnly
                                type="email"
                                name="email"
                                value={formData.email}
                                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>

                        <div>
                            <label className="block text-gray-700">Phone</label>
                            <input
                                type="text"
                                name="phone"
                                value={formData.phone}
                                onChange={handleChange}
                                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>

                        <div>
                            <label className="block text-gray-700">Working Place</label>
                            <input
                                type="text"
                                name="working_place"
                                value={formData.working_place}
                                onChange={handleChange}
                                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>

                        {/* Save and Cancel Buttons */}
                        <div className="flex justify-end space-x-4 mt-6">
                            <button
                                type="button"
                                onClick={() => setIsEditing(false)}
                                className="bg-gray-500 text-white px-6 py-2 rounded-lg hover:bg-gray-600 transition"
                            >
                                Cancel
                            </button>
                            <button
                                type="submit"
                                className="bg-primary text-white px-6 py-2 rounded-lg hover:bg-blue-600 transition"
                            >
                                Save Changes
                            </button>
                        </div>
                    </form>
                )}
            </div>
        </div>
    );
};

export default ProfilePage;