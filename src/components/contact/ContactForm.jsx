import { useState } from 'react';
import { FiUser, FiMail } from 'react-icons/fi';

const ContactForm = () => {
    const [message, setMessage] = useState('');
    const maxChars = 200;
    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Hello')
    }
    return (
        <div>
            <form onSubmit={handleSubmit} className="space-y-4">
                {/* Full Name */}
                <div className="flex items-center border rounded-md px-3 py-2 bg-gray-100">
                    <FiUser className="text-gray-500 mr-2" />
                    <input
                        type="text"
                        placeholder="Full Name"
                        className="bg-transparent w-full outline-none text-sm"
                    />
                </div>

                {/* Email */}
                <div className="flex items-center border rounded-md px-3 py-2 bg-gray-100">
                    <FiMail className="text-gray-500 mr-2" />
                    <input
                        type="email"
                        placeholder="Email address"
                        className="bg-transparent w-full outline-none text-sm"
                    />
                </div>

                {/* Message */}
                <div className="relative">
                    <textarea
                        placeholder="Write your message"
                        maxLength={maxChars}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        className="w-full h-40 p-3 border rounded-md bg-gray-100 resize-none outline-none text-sm"
                    />
                    <span className="absolute top-2 right-3 text-xs text-gray-400">
                        {message.length}/{maxChars}
                    </span>
                </div>

                {/* Submit Button */}
                <button
                    type="submit"
                    className="bg-[#002F6C] text-white px-8 py-2 rounded-full text-sm"
                >
                    Submit
                </button>
            </form>
        </div>
    );
};

export default ContactForm;