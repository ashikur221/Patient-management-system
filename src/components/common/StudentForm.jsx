import useAxiosSecure from '@/hooks/useAxiosSecure';
import { Flex, Modal, Image } from 'antd';
import React, { useState, useRef } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';
import pdf from '@/assets/images/pdf.png';
import photo from '@/assets/images/photo.png';
import { FaSpinner } from 'react-icons/fa';
import { useAuth } from '@/hooks/useAuth';
import { useNavigate } from 'react-router-dom';

const StudentForm = ({ title }) => {
    const [openResponsive, setOpenResponsive] = useState(false);
    const [previewFile, setPreviewFile] = useState(null);
    const [fileName, setFileName] = useState('');
    const fileInputRef = useRef(null);
    const { register, handleSubmit, reset, formState: { errors }, setValue } = useForm();
    const axiosSecure = useAxiosSecure();
    const [loading, setLoading] = useState(false)
    const navigate = useNavigate();

    const { user } = useAuth()

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (!file) return;

        // file size validation 
        const maxSize = 2 * 1024 * 1024; // 2MB in bytes
        if (file.size > maxSize) {
            toast.error('File size should be less than 2MB');
            if (fileInputRef.current) {
                fileInputRef.current.value = '';
            }
            return;
        }

        setFileName(file.name);

        // Preview logic
        if (file.type.startsWith('image/')) {
            const reader = new FileReader();
            reader.onload = () => {
                setPreviewFile(reader.result);
            };
            reader.readAsDataURL(file);
        } else if (file.type === 'application/pdf') {
            setPreviewFile(pdf); // You can replace this with a PDF icon
        } else {
            setPreviewFile(photo); // Default file icon
        }

        // Set the file for form submission
        setValue('document', e.target.files);
    };

    const handleRemoveFile = () => {
        setPreviewFile(null);
        setFileName('');
        setValue('document', null);
        if (fileInputRef.current) {
            fileInputRef.current.value = '';
        }
    };

    const onSubmit = async (data) => {
        setLoading(true);

        try {
            const formData = new FormData();

            // Append basic fields
            formData.append('medical_school_name', data.medical_school_name);
            formData.append('student_id', data.student_id);
            formData.append('expected_graduation_year', data.expected_graduation_year);
            formData.append('note', data.note);

            // Append file
            if (data.document && data.document[0]) {
                formData.append('document', data.document[0]);
            } else {
                toast.error('Please upload a document.');
                return;
            }

            const res = await axiosSecure.post('/student-verification', formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                },
            });

            if (res) {
                toast.success(res?.data?.message);
                reset();
                setPreviewFile(null);
                setFileName('');
                setOpenResponsive(false);
            } else {
                alert('Submission failed!');
            }
        } catch (err) {
            console.error(err);
            toast.error(err?.response?.data?.errors);
        } finally {
            setLoading(false)
        }
    };

    return (
        <Flex vertical gap="middle" align="flex-start">
            <div
                onClick={() => {
                    if (!user) {
                        toast.error('Please login first')
                        navigate('/signin')
                    } else {
                        setOpenResponsive(true)
                    }
                }}
                className="cursor-pointer flex items-center gap-2"
            >
                {title}
            </div>
  
            <Modal
                title="Student Verification Form"
                centered
                open={openResponsive}
                onCancel={() => {
                    setOpenResponsive(false);
                    setPreviewFile(null);
                    setFileName('');
                }}
                footer={null}
                width="600px"
            >
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                    <div>
                        <label className="block font-medium mb-1">Medical School Name</label>
                        <input
                            type="text"
                            {...register('medical_school_name', { required: true })}
                            className="w-full border border-blue-500 px-3 py-2 rounded"
                        />
                        {errors.school && <p className="text-red-500 text-sm">School name is required</p>}
                    </div>

                    <div>
                        <label className="block font-medium mb-1">Student ID / Enrollment No.</label>
                        <input
                            type="text"
                            {...register('student_id', { required: true })}
                            className="w-full border border-blue-500 px-3 py-2 rounded"
                        />
                        {errors.studentId && <p className="text-red-500 text-sm">Student ID is required</p>}
                    </div>

                    <div>
                        <label className="block font-medium mb-1">Expected Year of Graduation</label>
                        <input
                            type="number"
                            {...register('expected_graduation_year', {
                                required: true,
                                max: 2100,
                                min: 2024,
                            })}
                            className="w-full border border-blue-500 px-3 py-2 rounded"
                        />
                        {errors.expected_graduation_year?.type === 'required' && (
                            <p className="text-red-500 text-sm">Graduation year is required</p>
                        )}
                        {errors.expected_graduation_year?.type === 'max' && (
                            <p className="text-red-500 text-sm">Year must not be greater than 2100</p>
                        )}
                        {errors.expected_graduation_year?.type === 'min' && (
                            <p className="text-red-500 text-sm">Year must not be earlier than 2024</p>
                        )}
                    </div>

                    <div>
                        <label className="block font-medium mb-1">Upload Verification Document</label>
                        <input
                            type="file"
                            {...register('document',
                                {
                                    required: true,
                                    validate: {
                                        lessThan2MB: files => files[0]?.size < 2 * 1024 * 1024 || 'Max 2MB'
                                    }
                                })}
                            accept=".pdf,.jpg,.jpeg,.png"
                            className="w-full"
                            onChange={handleFileChange}
                            ref={fileInputRef}
                        />
                        {errors.document?.type === 'lessThan2MB' && (
                            <p className="text-red-500 text-sm">{errors.document?.message}</p>
                        )}
                        {errors.document && <p className="text-red-500 text-sm">Document is required</p>}

                        {/* Preview section */}
                        {previewFile && (
                            <div className="mt-2 border border-gray-200 rounded p-2">
                                <div className="flex justify-between items-center">
                                    <span className="text-sm text-gray-600">{fileName}</span>
                                    <button
                                        type="button"
                                        onClick={handleRemoveFile}
                                        className="text-red-500 hover:text-red-700 text-sm"
                                    >
                                        Remove
                                    </button>
                                </div>
                                <div className="mt-2 flex justify-center">
                                    {previewFile.endsWith('.pdf') ? (
                                        <div className="flex flex-col items-center">
                                            {/* <Image
                                                src={previewFile}
                                                alt="PDF preview"
                                                width={100}
                                                height={100}
                                                className="object-contain"
                                            /> */}
                                            <span className="text-xs mt-1">PDF Document</span>
                                        </div>
                                    ) : (
                                        <Image
                                            src={previewFile}
                                            alt="Document preview"
                                            width={200}
                                            height={200}
                                            className="object-contain max-h-40"
                                        />
                                    )}
                                </div>
                            </div>
                        )}
                    </div>

                    <div>
                        <label className="block font-medium mb-1">Optional Note</label>
                        <textarea
                            {...register('note')}
                            className="w-full border border-blue-500 px-3 py-2 rounded"
                            rows={3}
                            placeholder="Any additional info (optional)"
                        />
                    </div>

                    <div className="flex justify-end gap-5 mt-5">
                        <button
                            type="submit"
                            className="bg-primary w-32 text-white py-2 rounded-3xl hover:bg-blue-900"
                        >
                            {
                                loading ? 'Submitting...' : 'Submit'
                            }

                        </button>
                    </div>
                </form>
            </Modal>
        </Flex>
    );
};

export default StudentForm;