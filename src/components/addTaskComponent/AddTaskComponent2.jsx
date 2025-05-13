import React, { useState } from 'react';
import IconFile from '../icons/IconFile';
import { Button, Flex, Modal } from 'antd';
import AddTask from '../addNewPatient/AddTask';
import { tasks } from '@/lib/data/tasks';
import useAxiosSecure from '@/hooks/useAxiosSecure';
import { toast } from 'react-toastify';
import errorResponse from '@/lib/HandleError';
import { useForm } from 'react-hook-form';
import { usePatientHook } from '@/hooks/usePatientHook';
import { IconAddTask } from '../icons/IconPackages';


const AddTaskComponent2 = ({ id, alreadytasks }) => {
    const [openResponsive, setOpenResponsive] = useState(false);
    const [dropdown, setDropdown] = useState(false);
    const [custom, setCustom] = useState(false);
    const [customInput, setCustomInput] = useState('');
    const [selectedTasks, setSelectedTasks] = useState(alreadytasks ? alreadytasks : []);
    const [loading, setLoading] = useState(false);
    const axiosSecure = useAxiosSecure();
    const { control, register, handleSubmit, reset, setValue, watch, formState: { errors } } = useForm();
    const { refetchPatientData } = usePatientHook();

    console.log(alreadytasks)

    const handleTaskChange = (task) => {
        // Check if the task is already selected
        const isSelected = selectedTasks.some((t) => t.title === task.title);

        if (isSelected) {
            // If the task is already selected, remove it
            setSelectedTasks(selectedTasks.filter((t) => t.title !== task.title));
        } else {
            // If the task is not selected, add it
            setSelectedTasks([...selectedTasks, task]);
        }
    };

    console.log(id);


    const handleTaskRemove = (index) => {
        const updatedTasks = selectedTasks.filter((_, i) => i !== index);
        setSelectedTasks(updatedTasks);
    }

    const onSubmit = async (data) => {

        console.log(data);
        const payload = { tasks: selectedTasks }
        console.log(payload);
        try {
            setLoading(true);
            const res = await axiosSecure.put(`/patient-information/${id}`, payload);
            console.log(res);
            if (res) {
                toast.success(res?.data?.message);
                setSelectedTasks([]);
                refetchPatientData();

            }
        } catch (error) {

            const errorMessage = errorResponse(error);
            toast.error(errorMessage);
        } finally {
            setLoading(false);
        }
        setOpenResponsive(false);

    };

    return (
        <Flex vertical gap="middle" align="flex-start">

            {/* Responsive onClick={() => setOpenResponsive(true)} */}
            <div onClick={() => setOpenResponsive(true)} className='cursor-pointer flex items-center gap-2' type="" >
                <IconAddTask />
            </div>
            <Modal
                title="Taken Notes"
                centered
                open={openResponsive}
                onOk={() => setOpenResponsive(false)}
                onCancel={() => setOpenResponsive(false)}
                footer={null}
                width={{
                    xs: '90%',
                    sm: '80%',
                    md: '70%',
                    lg: '60%',
                    xl: '50%',
                    xxl: '40%',
                }}
            >
                <form action="" onSubmit={handleSubmit(onSubmit)}>
                    <div className="">
                        <AddTask dropdown={dropdown} setDropdown={setDropdown} taskArrays={tasks} custom={custom} setCustom={setCustom} customInput={customInput} setCustomInput={setCustomInput} handleTaskChange={handleTaskChange} selectedTasks={selectedTasks} handleTaskRemove={handleTaskRemove} />
                    </div>
                    <div className="flex justify-end gap-5 mt-5">
                        <button
                            type="submit"
                            className=" bg-primary w-32 text-white py-2 rounded-3xl hover:bg-blue-900"
                        >
                            {loading ? "Updating..." : "Update Task"}
                        </button>
                    </div>
                </form>
            </Modal>
        </Flex>
    );
};

export default AddTaskComponent2;