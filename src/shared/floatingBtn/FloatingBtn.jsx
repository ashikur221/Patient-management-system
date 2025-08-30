import { IoMdAddCircle } from "react-icons/io";
import { useState } from 'react';
import { Flex, Modal } from 'antd';
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import IconWard from "@/components/icons/IconWard";
import IconAge from "@/components/icons/IconAge";
import IconGender from "@/components/icons/IconGender";
import { IoMdArrowDropdown } from "react-icons/io";
import IconUrgency from "@/components/icons/IconUrgency";
import AddIcon from "@/components/addNewPatient/AddIcon";
import AddTask from "@/components/addNewPatient/AddTask";
import AdditionalNote from "@/components/addNewPatient/AdditionalNote";
import { toast } from "react-toastify";
import { usePatientHook } from "@/hooks/usePatientHook";
import { priorities } from "@/lib/data/priorities";
import CustomDropdown from "@/components/addNewPatient/CustomDropdown";
import { tasks } from "@/lib/data/tasks";
import { TbAlertHexagonFilled } from "react-icons/tb";
import useAxiosSecure from "@/hooks/useAxiosSecure";
import errorResponse from "@/lib/HandleError";
import { useQuery } from "@tanstack/react-query";
import Swal from "sweetalert2";
import { useAuth } from "@/hooks/useAuth";
import { FaPlusCircle } from "react-icons/fa";


const FloatingBtn = () => {
    const [openResponsive, setOpenResponsive] = useState(false);
    const [selectedTasks, setSelectedTasks] = useState([]);
    const [notes, setNotes] = useState([]);
    const [noteText, setNoteText] = useState('');
    const { control, register, handleSubmit, reset, setValue, watch, formState: { errors } } = useForm();
    const [show, setShow] = useState(false);
    const [dropdown, setDropdown] = useState(false);
    const [custom, setCustom] = useState(false);
    const [customInput, setCustomInput] = useState('');
    const { addPatient } = usePatientHook();
    const [loading, setLoading] = useState(false);
    const axiosSecure = useAxiosSecure();
    const navigate = useNavigate();
    const { user } = useAuth();

    // console.log(user);



    const onSubmit = async (data) => {

        console.log(data);
        const { patient_age, gender, diagnosis, ward_number, icon, priority_id } = data;
        const payload = { category_id: icon?.id, priority_id: priority_id || '5', patient_age, gender, suspected_diagnosis: diagnosis, ward_number, tasks: selectedTasks, notes }
        console.log(payload);
        try {
            setLoading(true);
            const res = await axiosSecure.post('/patient-information', payload);
            console.log(res);
            if (res) {
                toast.success(res?.data?.message);
                addPatient(res?.data?.data);
                setSelectedTasks([]);
                setNotes([]);
            }
        } catch (error) {
            console.log(error)
            Swal.fire({
                position: "top-end",
                icon: "error",
                title: error?.response?.data?.errors,
                showConfirmButton: false,
                timer: 1500
            });
            const errorMessage = errorResponse(error);
            toast.error(errorMessage);
        } finally {
            setLoading(false);
        }
        setOpenResponsive(false);
        reset();
    };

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

    const handleTaskRemove = (index) => {
        const updatedTasks = selectedTasks.filter((_, i) => i !== index);
        setSelectedTasks(updatedTasks);
    }

    const handleRemoveNote = (index) => {
        const updatedNotes = notes.filter((_, i) => i !== index);
        setNotes(updatedNotes);
    };

    const handleAddNote = () => {
        if (noteText.trim()) {
            setNotes([...notes, noteText]);
            setNoteText('');
        }
    };

    const handleIconSelect = (icon) => {
        setValue("icon", icon); // Set the selected icon in the form state
    };

    const handleNoPayment = () => {
        Swal.fire({
            title: "You need to purchase a plan to continue",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            confirmButtonText: "Yes"
        }).then((result) => {
            if (result.isConfirmed) {
                navigate('/#subscription');
            }
        });
    }

    const student = "verified";

    return (
        <div className=''>
            <Flex vertical gap="middle" align="flex-start">

                {/* Responsive */}
                <div type="" onClick={() => {
                    if (user?.payment_status === "succeeded" || student === "verified") {
                        setOpenResponsive(true)
                    } else {
                        handleNoPayment();
                    }
                }}>
                    <IoMdAddCircle className="text-6xl lg:text-9xl text-primary cursor-pointer rounded-full bg-white" />
                </div>
                <Modal
                    title="Add new patient"
                    centered
                    open={openResponsive}
                    onOk={() => setOpenResponsive(false)}
                    onCancel={() => setOpenResponsive(false)}
                    footer={null} // This removes the OK and Cancel buttons
                    width={{
                        xs: '90%',
                        sm: '80%',
                        md: '70%',
                        lg: '60%',
                        xl: '50%',
                        xxl: '40%',
                    }}
                >
                    <div className="flex justify-center items-center">
                        <div className="bg-white md:p-6 md:w-11/12 w-full">



                            <AddIcon watch={watch} show={show} setShow={setShow} handleIconSelect={handleIconSelect} />

                            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                                {/* ward  and age */}
                                <div className="grid lg:grid-cols-2 gap-4">
                                    <div className="relative">
                                        <input
                                            type="text"
                                            name="WordNo"
                                            placeholder="Ward No"
                                            {...register("ward_number", {
                                                required: "Ward number is required",
                                            })}
                                            className="w-full px-14 py-2 border border-gray-300 shadow-sm rounded-xl bg-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-400"
                                        />
                                        <div className="absolute top-1 left-3 text-lg">
                                            <IconWard />
                                        </div>
                                        {errors.ward_number && <p className="text-red-500 text-xs mt-1">{errors.ward_number.message}</p>}
                                    </div>

                                    {/* age  */}
                                    <div className="relative">
                                        <input
                                            type="number"
                                            name="age"
                                            placeholder="Patient age"
                                            {...register('patient_age')}
                                            className="w-full px-10 py-2 border border-gray-300 shadow-sm rounded-xl bg-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-400"
                                        />
                                        <div className="absolute top-2 left-3 text-lg">
                                            <IconAge />
                                        </div>
                                    </div>
                                </div>

                                <div className="relative">
                                    <input
                                        type="text"
                                        name="WordNo"
                                        placeholder="Suspected Diagnosis"
                                        {...register("diagnosis")}
                                        className="w-full px-14 py-2 border border-gray-300 shadow-sm rounded-xl bg-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-400"
                                    />
                                    <div className="absolute top-1 left-3 text-lg">
                                        <TbAlertHexagonFilled className="text-blue-500 text-xl mt-1.5" />
                                    </div>
                                </div>


                                {/* gender and level of urgency  */}
                                <div className="grid lg:grid-cols-2 gap-4">
                                    {/* gender  */}
                                    <div className="relative">
                                        <select
                                            name="gender"
                                            {...register("gender")}
                                            className="w-full px-14 py-2 border text-gray-400 shadow-sm border-gray-300 rounded-xl bg-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-400 appearance-none"
                                        >
                                            <option value="" disabled>

                                            </option>
                                            <option className="text-black bg-white" value="">Select Gender</option>
                                            <option className="text-black bg-white" value="male">Male</option>
                                            <option className="text-black bg-white" value="female">Female</option>
                                            {/* <option className="text-black bg-white" value="other">Other</option> */}
                                        </select>

                                        {/* Left Icon */}
                                        <div className="absolute top-2 left-3 text-lg">
                                            <IconGender />
                                        </div>

                                        {/* Dropdown Arrow Icon (Right) */}
                                        <div className="absolute top-3 right-3 text-lg pointer-events-none">
                                            <IoMdArrowDropdown /> {/* You can replace this with an actual icon like `AiOutlineDown` from React Icons */}
                                        </div>
                                    </div>




                                    <CustomDropdown
                                        priorities={priorities}
                                        control={control} // Pass the control prop
                                        name="priority_id"
                                    />
                                </div>

                                <AddTask dropdown={dropdown} setDropdown={setDropdown} taskArrays={tasks} custom={custom} setCustom={setCustom} customInput={customInput} setCustomInput={setCustomInput} handleTaskChange={handleTaskChange} selectedTasks={selectedTasks} handleTaskRemove={handleTaskRemove} />



                                <AdditionalNote noteText={noteText} setNoteText={setNoteText} handleAddNote={handleAddNote} handleRemoveNote={handleRemoveNote} notes={notes} />

                                <div className="flex justify-end gap-2">
                                    <Link to={''}>
                                        <button onClick={() => setOpenResponsive(false)} className="  py-2  w-32 border rounded-3xl text-primary font-bold hover:bg-blue-100">
                                            Cancel
                                        </button>
                                    </Link>
                                    <button
                                        type="submit"
                                        className=" bg-primary w-32 text-white py-1 rounded-3xl hover:bg-blue-900"
                                    >
                                        {loading ? "Saving..." : "Save Patient"}
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </Modal>
            </Flex>
        </div>
    );
};

export default FloatingBtn;