import { TbPointFilled } from "react-icons/tb";
import { FaCheckCircle, FaFileMedical, FaRegCircle, FaTasks } from "react-icons/fa";
import img from '../../assets/images/Frame.png';
import menu from '../../assets/images/menu.png';
import { Button } from "../ui/button";
import { Progress } from "@/components/ui/progress";
import { HiOutlineCalendarDateRange } from "react-icons/hi2";

import { usePatientHook } from "@/hooks/usePatientHook";
import FloatingBtn from "@/shared/floatingBtn/FloatingBtn";
import { useEffect, useRef, useState } from "react";
import NoteShow from "./NoteShow";
import { toast } from "react-toastify";
import TabSection from "./TabSection";
import EditPatient from "./EditPatient";
import AddTaskComponent from "../addTaskComponent/AddTaskComponent";
import image10 from '@/assets/images/iconPackages/dropdown/konsil2.png';
import useAxiosSecure from "@/hooks/useAxiosSecure";
import { useQuery } from "@tanstack/react-query";
import Democategory from '@/assets/images/iconPackages/blood.png';
import DemoTask from '@/assets/images/iconPackages/dropdown/ekg.png';
import { categories } from "@/lib/data/categories";
import { priorities } from "@/lib/data/priorities";
import { GridLoader } from "react-spinners";
import { Link } from "react-router-dom";
import dayjs from 'dayjs';
import { MdFemale, MdMale } from "react-icons/md";
import AddTaskComponent2 from "../addTaskComponent/AddTaskComponent2";
import IconAge from "../icons/IconAge";
import { FaPerson } from "react-icons/fa6";

const CardSection = () => {
    const { patients, deletePatient, deleteMultiplePatients, updateTaskStatus, currentPage, setCurrentPage, fetchedData, isLoading, searchQuery, clearSearch, priorityFilter } = usePatientHook();
    const [taskStatuses, setTaskStatuses] = useState({});
    const [menuShow, setMenuShow] = useState({});
    const [taskShow, setTaskShow] = useState({});
    // console.log(patients)
    // const [currentPage, setCurrentPage] = useState(1);

    // console.log(searchQuery);
    const axiosSecure = useAxiosSecure();

    const menuRefs = useRef({});
    const taskRefs = useRef({});

    useEffect(() => {
        const handleClickOutside = (event, state, refs, setState) => {
            Object.keys(state).forEach((id) => {
                if (state[id] && refs.current[id] && !refs.current[id].contains(event.target)) {
                    setState((prev) => ({ ...prev, [id]: false }));
                }
            });
        };

        const handleClickOutsideMenu = (event) => handleClickOutside(event, menuShow, menuRefs, setMenuShow);
        const handleClickOutsideTask = (event) => handleClickOutside(event, taskShow, taskRefs, setTaskShow);

        document.addEventListener("mousedown", handleClickOutsideMenu);
        document.addEventListener("mousedown", handleClickOutsideTask);
        return () => {
            document.removeEventListener("mousedown", handleClickOutsideMenu);
            document.removeEventListener("mousedown", handleClickOutsideTask);
        };
    }, [menuShow, taskShow]);

    const toggleState = (id, setState) => {
        setState((prev) => ({ ...prev, [id]: !prev[id] }));
    };

    const toggleTaskStatus = (patientId, title) => {
        console.log(patientId, title);
        updateTaskStatus(patientId, title);
    };

    // Delete related function 
    const [selectedPatients, setSelectedPatients] = useState([]);
    const handleSelectAll = () => {
        if (selectedPatients.length === patients.length) {
            // Deselect all
            setSelectedPatients([]);
        } else {
            // Select all
            const allIds = patients.map((patient) => patient.id);
            setSelectedPatients(allIds);
        }
    };

    const togglePatient = (id) => {
        setSelectedPatients((prev) =>
            prev.includes(id)
                ? prev.filter((pid) => pid !== id) // Deselect
                : [...prev, id]                    // Select
        );
    };

    const handleDelete = async (patientIds) => {
        const payload = { ids: patientIds };


        try {
            deleteMultiplePatients(payload);
            setSelectedPatients([]);
        } catch (error) {
            console.log(error)
        }


    }
    // console.log(selectedPatients)


    return (
        <div>



            {patients?.length > 0 && <>

                <TabSection />
                <div className="flex justify-end">
                    <button
                        onClick={handleSelectAll}
                        className={`border my-7 py-2 px-4 rounded flex items-center gap-2 ${selectedPatients.length > 0
                            ? 'bg-primary text-white'
                            : 'bg-secondary text-black'
                            }`}
                    >
                        {selectedPatients.length > 0 ? (
                            <>
                                <FaCheckCircle className="text-green-500 text-lg" />
                                Selected
                            </>
                        ) : (
                            <>
                                <FaRegCircle className="text-black text-lg" />
                                Select All
                            </>
                        )}
                    </button>

                    {
                        selectedPatients?.length > 0 &&
                        <button onClick={() => handleDelete(selectedPatients)} className="border my-7 py-2 px-4 rounded flex items-center gap-2 ml-4 text-white bg-red-500">Delete</button>
                    }
                </div>
            </>}


            {/* Card Section */}
            {patients?.length > 0 ? (
                <>
                    <div className="grid lg:grid-cols-3 gap-5">
                        {[...patients].reverse()?.map((item) => {
                            const completedTasks = item.tasks?.filter((item) => item?.status == 'done')?.length;
                            const totalTasks = item.tasks?.length;
                            const progress = totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0;
                            const formattedDate = dayjs(item.created_at).format('MMM D, YYYY');
                            const selectedCategory = categories.find((category) => category.id == item?.category_id);
                            const selectedPriority = priorities.find((priority) => priority.id == item?.priority_id);
                            const isSelected = selectedPatients.includes(item.id);

                            const backgroundClass = isSelected
                                ? 'bg-secondary'
                                : progress >= 95
                                    ? 'bg-[#94fc94]'
                                    : 'bg-[#f7f7f7]';
                            return (
                                <div key={item.id} className={`h-full `}>

                                    <div
                                        onClick={() => {
                                            if (selectedPatients.length > 0) {
                                                togglePatient(item.id);
                                            }
                                        }}
                                        className={`border shadow-sm p-4 rounded-2xl h-full ${backgroundClass} flex flex-col ${isSelected ? 'border-primary' : 'border-gray-300'}`}

                                    >
                                        {/* Header */}
                                        <div className="flex justify-between border-b-2 pb-4 relative">
                                            <div className="flex flex-wrap items-center gap-2">
                                                <img
                                                    src={selectedCategory?.image || Democategory}
                                                    alt=""
                                                    className="rounded-3xl w-16"
                                                />
                                                <p className="text-base text-gray-500">Ward no: </p>
                                                <p className="font-bold text-base">{item?.ward_number}</p>
                                                <TbPointFilled
                                                    style={{
                                                        color: selectedPriority?.colorCode || "#0000FF",
                                                    }}
                                                    className="text-3xl"
                                                />
                                                <div className="flex flex-wrap  gap-2 items-center">

                                                    {
                                                        item?.patient_age &&
                                                        <p className="flex items-center gap-2"><span className="font-bold">Age:</span>{item?.patient_age}</p>
                                                    }

                                                    {
                                                        item?.gender == "male" ? <div className="flex items-center gap-2"><MdMale className="text-3xl" /> Male</div> : <div className="flex items-center gap-2"><span className="font-bold">Gender:</span><MdFemale className="text-3xl" />Female</div>
                                                    }
                                                    {
                                                        item?.suspected_diagnosis &&
                                                        <p className="flex items-center gap-2"><span className="font-bold">Diagnosis:</span><FaFileMedical className="text-xl" />{item?.suspected_diagnosis}</p>
                                                    }




                                                </div>
                                            </div>
                                            <div
                                                onClick={() => toggleState(item.id, setMenuShow)}
                                                className="pt-4 cursor-pointer"
                                            >
                                                <img src={menu} alt="" />
                                            </div>
                                            {/* Menu btn modal */}
                                            <div
                                                ref={(el) => (menuRefs.current[item.id] = el)}
                                                className={`p-2 absolute -right-3 top-6 transition-all ease-in-out duration-300 transform ${menuShow[item.id]
                                                    ? "opacity-100 translate-y-0 scale-100"
                                                    : "opacity-0 translate-y-5 scale-95 pointer-events-none"
                                                    }`}
                                            >
                                                <div className="">
                                                    <EditPatient id={item?.id} />
                                                </div>
                                                <button
                                                    onClick={() => deletePatient(item?.id)}
                                                    className="bg-white w-full shadow-sm rounded-lg py-2 border"
                                                >
                                                    Delete
                                                </button>
                                                {/* <button
                                                    onClick={() => toggleState(item.id, setTaskShow)}
                                                    className="bg-white w-full shadow-sm rounded-lg py-2 border"
                                                >
                                                    Add Task
                                                </button> */}
                                            </div>

                                            {/* Add Task component modal */}
                                            <div
                                                ref={(el) => (taskRefs.current[item.id] = el)}
                                                className={`p-2 z-10 absolute -right-3 top-3/4 w-full transition-all ease-in-out duration-300 transform ${taskShow[item.id]
                                                    ? "opacity-100 translate-y-0 scale-100"
                                                    : "opacity-0 translate-y-5 scale-95 pointer-events-none"
                                                    }`}
                                            >
                                                {/* <AddTaskComponent toggleTask={() => toggleState(item.id, setTaskShow)} patientId={item.id} /> */}
                                            </div>


                                        </div>



                                        {/* Task Buttons */}
                                        <div className="py-5 flex flex-wrap gap-2 overflow-y-auto flex-1">
                                            {item?.tasks?.map((task, taskIndex) => (
                                                <Button
                                                    key={taskIndex}
                                                    onClick={() => toggleTaskStatus(item?.id, task?.title)}
                                                    className={`lg:text-lg rounded-3xl border transition-all ${task?.status === "done"
                                                        ? "bg-[#e6f2ff] text-[#007cfb]"
                                                        : "bg-red-200 text-red-600"
                                                        } hover:bg-white hover:text-black hover:border`}
                                                >
                                                    {task?.title === "Konsil" ? (
                                                        <img src={DemoTask} alt="" className="w-[26px] -mr-2" />
                                                    ) : (
                                                        <></>
                                                    )}
                                                    <img src={task?.image || DemoTask} alt="" className="w-5" />
                                                    {task?.title}
                                                </Button>
                                            ))}
                                        </div>

                                        {/* Progress */}
                                        <div className="space-y-2">
                                            <div className="flex justify-between">
                                                <div className="flex items-center gap-2">
                                                    <FaTasks />
                                                    <p className="text-lg">Progress</p>
                                                </div>
                                                <p className="text-lg">
                                                    {completedTasks}/{totalTasks}
                                                </p>
                                            </div>
                                            <Progress value={progress} className="border" />
                                        </div>

                                        {/* Footer */}
                                        <div className="pt-5 pb-3">
                                            <div className="flex items-center justify-between">
                                                <p className="flex text-gray-500 items-center gap-2">
                                                    <HiOutlineCalendarDateRange className="text-xl" />
                                                    {formattedDate}
                                                </p>
                                                <div className="flex items-center gap-4">


                                                    {
                                                        progress >= 95 && (
                                                            <button
                                                                onClick={() => deletePatient(item?.id)}
                                                                className="bg-red-500 text-white w-full shadow-sm rounded-lg py-2 px-4 "
                                                            >
                                                                Delete
                                                            </button>
                                                        )
                                                    }


                                                    <p className="">
                                                        <NoteShow
                                                            id={item?.id}
                                                            NoOfNotes={item?.notes?.length}
                                                            notes={item?.notes}
                                                        />
                                                    </p>
                                                    <div className="">
                                                        <AddTaskComponent2 id={item?.id} alreadytasks={item?.tasks} />
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    {/* Pagination Controls */}
                    <div className="flex justify-center mt-4">

                        <button
                            onClick={() => setCurrentPage((prev) => Math.max(1, prev - 1))}
                            disabled={currentPage === 1}
                            className="px-4 py-2 bg-primary text-white rounded disabled:bg-gray-300"
                        >
                            Previous
                        </button>
                        <span className="mx-4 py-2">
                            Page {currentPage} of {fetchedData?.pagination?.total_pages}
                        </span>
                        <button
                            onClick={() => setCurrentPage((prev) => Math.min(fetchedData?.pagination?.total_pages, prev + 1))}
                            disabled={currentPage === fetchedData?.pagination?.total_pages}
                            className="px-4 py-2 bg-primary text-white rounded disabled:bg-gray-300"
                        >
                            Next
                        </button>
                    </div>
                </>
            ) : (
                // For no data
                <>
                    {isLoading ?
                        <div className="min-h-screen flex justify-center items-center">
                            <GridLoader color="#003469" />
                        </div> :
                        <>

                            {
                                searchQuery || priorityFilter ?
                                    <div className="h-[40vh] gap-10 flex flex-col justify-center items-center">
                                        <p className="text-5xl font-bold text-red-500">No Data Found</p>
                                        <button className="bg-primary text-white px-5 py-3 rounded-lg" onClick={clearSearch}>Clear Search</button>

                                    </div>
                                    :
                                    <div className="md:w-1/4 mt-20 mx-auto">
                                        <div className="bg-[#f7f7f7] border border-red-100 shadow-sm p-4 rounded-2xl">
                                            <div className="py-5 flex flex-col items-center justify-center gap-2 cursor-pointer">
                                                <FloatingBtn />
                                                <p className="text-xl font-bold text-gray-500">Add Patient</p>
                                            </div>
                                        </div>
                                    </div>
                            }
                        </>
                    }
                </>
            )}


        </div>

    );
};

export default CardSection;