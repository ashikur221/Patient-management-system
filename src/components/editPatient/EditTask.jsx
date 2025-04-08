/* eslint-disable react/prop-types */
import { useEffect, useRef, useState } from 'react';
import IconTask from '../icons/IconTask';
import { IoMdArrowDropdown } from 'react-icons/io';
import { TiDelete } from 'react-icons/ti';
import { toast } from 'react-toastify';
import { Dropdown, Input, Menu, Modal } from 'antd';
import { tasks } from '@/lib/data/tasks';
import image9 from '@/assets/images/iconPackages/dropdown/bericht.png';
import customImg from '@/assets/images/iconPackages/dropdown/✏️.png';
import image10 from '@/assets/images/iconPackages/dropdown/konsil2.png';
import { usePatientHook } from '@/hooks/usePatientHook';
import { CiMenuKebab } from "react-icons/ci";
import { ExclamationCircleOutlined } from '@ant-design/icons';


const EditTask = ({ selectedTasks, setSelectedTasks, selectedPatient }) => {
    // console.log(selectedPatient);

    // all states 
    const [dropdown, setDropdown] = useState(false);
    const [customInput, setCustomInput] = useState('');
    const [custom, setCustom] = useState(false);
    const [isEditModalVisible, setIsEditModalVisible] = useState(false);
    const [selectedTask, setSelectedTask] = useState(null);
    const [editInputValue, setEditInputValue] = useState('');


    console.log('selected task', selectedTasks);
    const { addCustomTask, deleteCustomTask, updateCustomTask } = usePatientHook();


    const menu = (task) => (
        <Menu>
            <Menu.Item key="edit" onClick={() => showEditModal(task)}>
                Edit
            </Menu.Item>
            <Menu.Item key="delete" onClick={() => showDeleteConfirm(task)}>
                Delete
            </Menu.Item>
        </Menu>
    );

    const showDeleteConfirm = (task) => {
        Modal.confirm({
            title: 'Are you sure you want to delete this task?',
            icon: <ExclamationCircleOutlined />,
            content: 'This action cannot be undone',
            okText: 'Yes',
            okType: 'danger',
            cancelText: 'No',
            onOk() {
                handleDeleteTask(task);
            },
            onCancel() {
                console.log('Cancel');
            },
        });
    };

    const handleDeleteTask = (task) => {
        // Call your API to delete the task
        deleteCustomTask(task.id)
        console.log('Task deleted:', task);
    };

    const showEditModal = (task) => {
        setSelectedTask(task);
        setEditInputValue(task.title);
        setIsEditModalVisible(true);
    };

    const handleEditTask = () => {
        // Call your API to update the task
        // console.log('Task updated:', selectedTask.id, editInputValue);
        updateCustomTask(selectedTask.id, editInputValue);

        setIsEditModalVisible(false);
    };

    const handleCancelEdit = () => {
        setIsEditModalVisible(false);
    };




    // Ref for modal 
    const modalRef = useRef(null);

    // Close modal when clicking outside 
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (modalRef.current && !modalRef.current.contains(event.target)) {
                setDropdown(false); // close the modal
            }
        };

        // Add event listener when the modal is open 
        if (dropdown) {
            document.addEventListener("mousedown", handleClickOutside);
        }

        // Cleanup the event listener 
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };

    }, [dropdown, setDropdown]);


    const { taskList, setTaskList } = usePatientHook();




    // all functions 
    const handleInputChange = () => {
        if (!customInput.trim()) return; // Prevent empty task from being added
        // setTaskList([...taskList, { image: image9, title: customInput }]);
        setCustomInput(""); // Reset input after adding
        addCustomTask(customInput);
        setCustom(!custom)
    };

    // const handleTaskChange = (task) => {
    //     // Check if the task is already selected
    //     const isSelected = selectedTasks.some((t) => t.title === task.title);

    //     if (isSelected) {
    //         // If the task is already selected, remove it
    //         setSelectedTasks(selectedTasks.filter((t) => t.title !== task.title));
    //     } else {
    //         // If the task is not selected, add it
    //         setSelectedTasks([...selectedTasks, task]);
    //     }
    // };


    const handleTaskChange = (task) => {
        // Check if the task is already selected
        const isSelected = selectedTasks.some((t) => t.title === task.title);

        if (isSelected) {
            // Remove the task if it's already selected
            setSelectedTasks((prevTasks) => prevTasks.filter((t) => t.title !== task.title));
        } else {
            // Check if this task already exists in the selectedPatient's tasks
            const existingTask = selectedPatient?.tasks?.find((t) => t.title === task.title);

            // Preserve the status if the task exists in selectedPatient, otherwise use the default status
            const updatedTask = {
                ...task,
                status: existingTask ? existingTask.status : task.status || 'pending', // Default to 'pending' if no status is provided
            };

            // Add the updated task to the selectedTasks list
            setSelectedTasks((prevTasks) => [...prevTasks, updatedTask]);
        }

        // Debugging logs
        // console.log('Selected Tasks:', selectedTasks);
        // console.log('Selected Patient Tasks:', selectedPatient?.tasks);
    };

    const handleTaskRemove = (index) => {
        const updatedTasks = selectedTasks.filter((_, i) => i !== index);
        setSelectedTasks(updatedTasks);
    }

    return (
        <div>
            <div>
                <div className="relative">
                    {/* Dropdown Trigger */}
                    {/* <div
                        onClick={() => setDropdown(!dropdown)}
                        className="w-full px-4 py-2 border text-gray-400 border-gray-300 shadow-sm rounded-xl bg-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-400 appearance-none flex items-center justify-between"
                    >
                        <div className="flex gap-5">
                            <IconTask />
                            <div className="p"> Edit Task</div>
                        </div>
                        <div className="text-black">
                            <IoMdArrowDropdown />
                        </div>
                    </div> */}

                    {/* Dropdown Menu */}
                    {/* ${dropdown
                        ? "opacity-100 translate-y-0 scale-100"
                        : "opacity-0 translate-y-5 scale-95 pointer-events-none"
                    } */}
                    <div
                        ref={modalRef}
                        className={` bg-white border  z-10 w-full  p-4 overflow-y-auto rounded-2xl transition-all ease-in-out duration-300 transform `}
                    >
                        <div className="flex justify-center py-5">
                            {/* <TiDelete onClick={() => setDropdown(false)} className="text-4xl text-primary cursor-pointer" /> */}
                            <p className="text-2xl text-primary font-bold">Task Lists</p>

                        </div>

                        {/* Task List */}
                        <div className="grid grid-cols-2  md:grid-cols-3 gap-4">
                            {taskList?.map((item, index) => {
                                const isSelected = selectedTasks.some(
                                    (task) => task.title === item.title
                                );
                                return (
                                    <div
                                        key={index}
                                        onClick={() => handleTaskChange(item)}
                                        className={`${isSelected
                                            ? "bg-primary text-white"
                                            : "bg-gray-200 text-gray-600"
                                            }
                                         hover:bg-blue-800 hover:text-white border bg-gray-200 shadow-sm flex p-2 justify-center items-center gap-2  rounded-lg  cursor-pointer`}
                                    >
                                        {
                                            item?.title === "Konsil" ? <img src={image10} alt="" className="w-[26px] -mr-2" /> : <></>
                                        }
                                        <img src={item?.image} alt="" className='w-5' />

                                        <p className="font-semibold text-[12px] lg:text-lg">{item?.title}</p>

                                        {/* for custom task add menu option  */}
                                        {
                                            item?.id && (
                                                <Dropdown overlay={menu(item)} trigger={['click']}>
                                                    <CiMenuKebab
                                                        className="font-bold text-xl "
                                                        onClick={(e) => e.stopPropagation()} // Prevent the task selection when clicking the menu
                                                    />
                                                </Dropdown>
                                            )}


                                    </div>
                                );
                            })}

                            {/* Custom Task Option */}
                            <div
                                onClick={() => setCustom(!custom)}
                                className=" hover:bg-primary text-gray-600 text-lg hover:text-white  border bg-gray-200 shadow-sm flex p-2 justify-center items-center gap-2  rounded-lg cursor-pointer"
                            >
                                <img src={customImg} alt="" className='w-4' />
                                <p className="font-semibold  text-[12px] md:text-lg">Custom</p>
                            </div>

                            {/* Edit Modal */}
                            <Modal
                                title="Edit Task"
                                visible={isEditModalVisible}
                                onOk={handleEditTask}
                                onCancel={handleCancelEdit}
                            >
                                <Input
                                    value={editInputValue}
                                    onChange={(e) => setEditInputValue(e.target.value)}
                                />
                            </Modal>
                        </div>



                    </div>

                    {/* Custom Task Input */}
                    <div
                        className={`absolute w-full md:w-1/2 md:right-40 rounded-2xl p-4 -top-40 bg-white border shadow-lg transition-all ease-in-out duration-300 transform ${custom
                            ? "opacity-100 translate-y-0 scale-100"
                            : "opacity-0 translate-y-5 scale-95 pointer-events-none"
                            }`}
                    >
                        <label className="mb-2">
                            <div className="flex justify-end">
                                <TiDelete onClick={() => setCustom(!custom)} className="text-4xl text-primary cursor-pointer" />
                            </div>
                            <div className="text-xl font-semibold">
                                Add Custom task
                                <form className="my-2">
                                    <div className="flex gap-2">
                                        <Input
                                            value={customInput}
                                            onChange={(e) => setCustomInput(e.target.value)}
                                            placeholder="Type here"
                                        />
                                        <button
                                            onClick={handleInputChange}
                                            type="button"
                                            className="bg-primary text-white py-2 px-6 rounded-3xl text-[16px]"
                                        >
                                            Save
                                        </button>
                                    </div>
                                </form>
                            </div>
                        </label>
                    </div>
                </div>

                {/* Display Selected Tasks */}
                <p className="text-2xl text-primary font-bold">Your added Task Lists</p>

                <div className="mt-4 flex flex-wrap gap-2">
                    {selectedTasks?.map((task, index) => (
                        <div key={index} className="bg-secondary px-2 py-2 rounded-3xl mb-2">
                            <div className="flex items-center gap-4 justify-between">
                                <div className="flex items-center gap-2">
                                    {
                                        task?.title === "Konsil" ? <img src={image10} alt="" className="w-[26px] -mr-2" /> : <></>
                                    }
                                    <img src={task?.image} alt="" className='w-4' />

                                    <p className="font-semibold text-primary">{task?.title}</p>
                                </div>
                                <div onClick={() => handleTaskRemove(index)}>
                                    <TiDelete className="text-3xl text-primary" />
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default EditTask;