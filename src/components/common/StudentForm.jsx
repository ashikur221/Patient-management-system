import { Flex, Modal } from 'antd';
import React, { useState } from 'react';
import { useForm } from 'react-hook-form';

const StudentForm = ({ title }) => {
    const [openResponsive, setOpenResponsive] = useState(false);
    const { register, handleSubmit, reset, formState: { errors } } = useForm();

    const onSubmit = async (data) => {
       

        

        console.log('payload', data);

        // try {
        //     const res = await fetch('/api/verify-student', {
        //         method: 'POST',
        //         body: formData,
        //     });

        //     if (res.ok) {
        //         alert('Verification document submitted!');
        //         reset();
        //         setOpenResponsive(false);
        //     } else {
        //         alert('Submission failed!');
        //     }
        // } catch (err) {
        //     console.error(err);
        //     alert('An error occurred.');
        // }
    };

    return (
        <Flex vertical gap="middle" align="flex-start">
            <div
                onClick={() => setOpenResponsive(true)}
                className="cursor-pointer flex items-center gap-2"
            >
                {title}
            </div>

            <Modal
                title="Student Verification Form"
                centered
                open={openResponsive}
                onCancel={() => setOpenResponsive(false)}
                footer={null}
                width="600px"
            >
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                    <div>
                        <label className="block font-medium mb-1">Full Name</label>
                        <input
                            type="text"
                            {...register('fullName', { required: true })}
                            className="w-full border px-3 py-2 rounded"
                        />
                        {errors.fullName && <p className="text-red-500 text-sm">Full name is required</p>}
                    </div>

                    <div>
                        <label className="block font-medium mb-1">Email Address</label>
                        <input
                            type="email"
                            {...register('email', { required: true })}
                            className="w-full border px-3 py-2 rounded"
                        />
                        {errors.email && <p className="text-red-500 text-sm">Email is required</p>}
                    </div>

                    <div>
                        <label className="block font-medium mb-1">Phone Number (optional)</label>
                        <input
                            type="tel"
                            {...register('phone')}
                            className="w-full border px-3 py-2 rounded"
                        />
                    </div>

                    <div>
                        <label className="block font-medium mb-1">Medical School Name</label>
                        <input
                            type="text"
                            {...register('school', { required: true })}
                            className="w-full border px-3 py-2 rounded"
                        />
                        {errors.school && <p className="text-red-500 text-sm">School name is required</p>}
                    </div>

                    <div>
                        <label className="block font-medium mb-1">Student ID / Enrollment No.</label>
                        <input
                            type="text"
                            {...register('studentId', { required: true })}
                            className="w-full border px-3 py-2 rounded"
                        />
                        {errors.studentId && <p className="text-red-500 text-sm">Student ID is required</p>}
                    </div>

                    <div>
                        <label className="block font-medium mb-1">Expected Year of Graduation</label>
                        <input
                            type="number"
                            {...register('graduationYear', { required: true })}
                            className="w-full border px-3 py-2 rounded"
                        />
                        {errors.graduationYear && <p className="text-red-500 text-sm">Graduation year is required</p>}
                    </div>

                    <div>
                        <label className="block font-medium mb-1">Upload Verification Document</label>
                        <input
                            type="file"
                            {...register('document', { required: true })}
                            accept=".pdf,.jpg,.jpeg,.png"
                            className="w-full"
                        />
                        {errors.document && <p className="text-red-500 text-sm">Document is required</p>}
                    </div>

                    <div>
                        <label className="block font-medium mb-1">Optional Note</label>
                        <textarea
                            {...register('notes')}
                            className="w-full border px-3 py-2 rounded"
                            rows={3}
                            placeholder="Any additional info (optional)"
                        />
                    </div>

                    <div className="flex justify-end gap-5 mt-5">
                        <button
                            type="submit"
                            className="bg-primary w-32 text-white py-2 rounded-3xl hover:bg-blue-900"
                        >
                            Submit
                        </button>
                    </div>
                </form>
            </Modal>
        </Flex>
    );
};

export default StudentForm;
