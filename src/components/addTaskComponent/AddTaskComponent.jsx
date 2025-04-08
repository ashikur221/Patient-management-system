import { tasks } from '@/lib/data/tasks';
import React, { useState } from 'react';




import { TiDelete } from 'react-icons/ti';

const AddTaskComponent = ({ toggleTask, patientIndex }) => {

    const [taskList, setTaskList] = useState(Array.isArray(tasks) ? tasks : []);

    return (
        <div className="bg-white border md:p-10 p-4 rounded-lg">
            <div className="flex justify-end cursor-pointer">
                <TiDelete onClick={() => toggleTask(patientIndex)} className="text-4xl text-primary" />
            </div>
            <p className="md:text-3xl font-bold border-b-2 py-3 mb-5">Add task</p>
            <div className="flex flex-wrap gap-4 ">
                {
                    taskList?.map((item, index) => (
                        <div className="border hover:bg-primary text-gray-600 text-lg hover:text-white bg-gray-200 shadow-sm flex p-2 justify-center items-center gap-2  rounded-lg" key={index}>
                            <img src={item?.image} alt="" className='w-5' />
                            <p className="">{item?.title}</p>
                        </div>
                    ))
                }
            </div>

        </div>
    );
};

export default AddTaskComponent;