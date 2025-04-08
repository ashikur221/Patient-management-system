/* eslint-disable react/prop-types */
import React, { useEffect, useState } from 'react';
import { Button, Flex, Modal } from 'antd';
import { useForm } from 'react-hook-form';
import EditIcon from '../editPatient/EditIcon';
import { Link } from 'react-router-dom';
import { IoMdArrowDropdown } from 'react-icons/io';
import IconUrgency from '../icons/IconUrgency';
import IconWard from '../icons/IconWard';
import IconAge from '../icons/IconAge';
import IconGender from '../icons/IconGender';
import EditTask from '../editPatient/EditTask';
import EditNotes from '../editPatient/EditNotes';
import { toast } from 'react-toastify';
import CustomDropdown from '../addNewPatient/CustomDropdown';
import { priorities } from '@/lib/data/priorities';
import { TbAlertHexagonFilled } from 'react-icons/tb';
import { usePatientHook } from '@/hooks/usePatientHook';
import EditLevel from './EditLevel';
import { categories } from '@/lib/data/categories';

const EditPatient = ({ id }) => {
    const [show, setShow] = useState(false);

    // console.log(id);
    const { patients, editPatient } = usePatientHook();
    const [selectedPatient, setSelectedPatient] = useState(null);

    const [selectedTasks, setSelectedTasks] = useState([]);
    const [notes, setNotes] = useState([]);
    const [noteText, setNoteText] = useState('');

    useEffect(() => {
        if (id) {
            const foundPatient = patients?.find(patient => patient?.id == id) || null;
            setSelectedPatient(foundPatient);
        } else {
            setSelectedPatient(null); // Reset if id is null/undefined
        }
    }, [id, patients]); // Update when id or patients change


    // Update dependent states when selectedPatient changes
    useEffect(() => {
        setSelectedTasks(selectedPatient?.tasks || []);
        setNotes(selectedPatient?.notes || []);
    }, [selectedPatient]);

    const selectedCategoryObj = categories?.find((item) => item.id == selectedPatient?.category_id); // Find category object
    // const [selectedTasks, setSelectedTasks] = useState(selectedPatient?.tasks ? selectedPatient?.tasks : []);
    // const [notes, setNotes] = useState(selectedPatient?.notes ? selectedPatient?.notes : []);


    // for handling notes 
    // all states 

    // console.log('selected patient from edit patient', selectedPatient);
    // set selected tasks 



    const { control, handleSubmit, register, setValue, watch } = useForm({
        defaultValues: {
            icon: selectedCategoryObj || null,
        },
    });
    const [openResponsive, setOpenResponsive] = useState(false);

    useEffect(() => {
        if (selectedPatient?.gender) {
            setValue("gender", selectedPatient.gender);
        }
    }, [selectedPatient, setValue]);

    const onSubmit = (data) => {
        // const updatedTasks = selectedTasks.map(({ status, ...rest }) => rest);
        // console.log(updatedTasks);
        const { icon, ward_number, patient_age, suspected_diagnosis, gender, priority_id
        } = data;
        const payload = { category_id: icon?.id, ward_number, patient_age, suspected_diagnosis, gender, priority_id, notes, tasks: selectedTasks }
        console.log('payload', payload);
        editPatient(id, payload);

        setOpenResponsive(false);
    };




    return (
        <Flex vertical gap="middle" align="flex-start">

            {/* Responsive */}

            <button onClick={() => setOpenResponsive(true)} className="bg-white px-12 shadow-sm rounded-lg py-2 border">Edit</button>

            <Modal
                title="Edit Patient Details"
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
                <div>
                    <EditIcon watch={watch} show={show} setShow={setShow} setValue={setValue} selectedCategoryObj={selectedCategoryObj} />

                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                        {/* ward  and age */}
                        <div className="grid lg:grid-cols-2 gap-4">
                            <div className="relative">
                                <input
                                    type="text"
                                    name="WordNo"
                                    defaultValue={selectedPatient?.ward_number}
                                    placeholder="Ward No"
                                    {...register("ward_number", { required: true })}
                                    className="w-full px-14 py-2 border border-gray-300 shadow-sm rounded-xl bg-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-400"
                                />
                                <div className="absolute top-1 left-3 text-lg">
                                    <IconWard />
                                </div>
                            </div>

                            {/* age  */}
                            <div className="relative">
                                <input
                                    type="text"
                                    name="age"
                                    defaultValue={selectedPatient?.patient_age}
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
                                name="diagnosis"
                                defaultValue={selectedPatient?.suspected_diagnosis}
                                placeholder="Suspected Diagnosis"
                                {...register("suspected_diagnosis")}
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
                                    defaultValue={selectedPatient?.gender}
                                    {...register("gender", { required: true })}
                                    className="w-full px-14 py-2 border text-gray-400 shadow-sm border-gray-300 rounded-xl bg-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-400 appearance-none"
                                >
                                    <option disabled defaultValue>
                                        Select Gender
                                    </option>
                                    <option className="text-black bg-white" value="male">Male</option>
                                    <option className="text-black bg-white" value="female">Female</option>
                                    <option className="text-black bg-white" value="other">Other</option>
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
                            {/* level  */}
                            <EditLevel
                                priorities={priorities}
                                control={control}
                                name="priority_id"
                                selectedPriority={selectedPatient?.priority_id}
                            />

                        </div>

                        <EditTask selectedTasks={selectedTasks} setSelectedTasks={setSelectedTasks} selectedPatient={selectedPatient} />
                        <EditNotes notes={notes} setNotes={setNotes} noteText={noteText} setNoteText={setNoteText} />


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
                                Update Patient
                            </button>
                        </div>
                    </form>
                </div>
            </Modal>
        </Flex>
    );
};
export default EditPatient;