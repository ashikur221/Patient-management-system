import { useAuth } from "@/hooks/useAuth";
import useAxiosSecure from "@/hooks/useAxiosSecure";
import { usePatientHook } from "@/hooks/usePatientHook";
import { useQuery } from "@tanstack/react-query";

const Statistics = () => {
    const {user}=useAuth();
    const {statistics} = usePatientHook();
    return (
        <div>
            <div className="lg:flex justify-between pt-10 pb-5 border-b">
                <div className="lg:w-1/4 my-4 lg:my-0">
                    <p className="text-3xl font-bold">
                        {user?.working_place}
                    </p>
                    <p className="text-2xl text-[#007CFB]">
                        Welcome, Dr. {user?.name}
                    </p>
                </div>
                <div className="lg:w-3/4 lg:flex space-y-4 lg:space-y-0 justify-end items-center gap-5">
                    <div className="border bg-primary text-white hover:bg-secondary hover:text-primary rounded-2xl  px-10 py-4 flex items-center transition-all ease-in-out duration-300">
                        <p className="text-6xl w-1/2 font-bold">{statistics?.total_patient}</p>
                        <p className="text-2xl w-1/2">Total Patients</p>
                    </div>

                    <div className="border bg-secondary hover:bg-primary hover:text-secondary text-primary  px-4 py-4  rounded-2xl flex items-center transition-all ease-in-out gap-3 duration-300">
                        <p className="text-6xl font-bold">{statistics?.pending_task}</p>
                        <p className="text-2xl w-1/2">Pending Task</p>
                    </div>

                    {/* <div className="border bg-secondary text-primary p-4 rounded-2xl flex items-center hover:bg-primary hover:text-secondary transition-all ease-in-out duration-300">
                        <p className="text-6xl w-1/2 font-bold">04</p>
                        <p className="text-2xl w-1/2">Taken Notes</p>
                    </div> */}
                   
                </div>
            </div>
        </div>
    );
};

export default Statistics;