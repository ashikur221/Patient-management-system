import { PatientContext } from '@/context';
import { useAuth } from '@/hooks/useAuth';
import useAxiosSecure from '@/hooks/useAxiosSecure';
import { tasks } from '@/lib/data/tasks';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { useEffect, useRef, useState } from 'react';
import { toast } from 'react-toastify';
import Swal from 'sweetalert2';

const PatientProvider = ({ children }) => {
    const formRef = useRef();
    const { user } = useAuth();
    const [currentPage, setCurrentPage] = useState(1);

    const [searchQuery, setSearchQuery] = useState('');
    const [priorityFilter, setPriorityFilter] = useState(null);
    // console.log('User from patient context:', user);

    const [patients, setPatients] = useState([]);
    const [searchedPatient, setSearchedPatient] = useState([]);
    const [statistics, setStatistics] = useState(null);
    const [taskList, setTaskList] = useState(Array.isArray(tasks) ? tasks : []);
    const queryClient = useQueryClient();
    const axiosSecure = useAxiosSecure();







    // Function to add a new patient
    const addPatient = (newPatient) => {
        setPatients((prevPatients) => [...prevPatients, newPatient]);
        queryClient.invalidateQueries(['statistics']);
    };

    // Function to delete a patient
    const deletePatient = async (id) => {

        Swal.fire({
            title: "Are you sure?",
            text: "You won't be able to revert this!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes, delete it!"
        }).then(async (result) => {
            if (result.isConfirmed) {
                const toastId = toast.loading('Removing Patient...');
                try {
                    const res = await axiosSecure.delete(`/patient-information/${id}`);
                    if (res) {
                        setPatients((prevPatients) => prevPatients.filter(patient => patient._id !== id));
                        queryClient.invalidateQueries(['statistics']);
                        toast.update(toastId, {
                            render: 'Deleted successfully',
                            type: 'success',
                            isLoading: false,
                            autoClose: 3000,
                        });
                    }
                } catch (error) {
                    console.log(error);
                    toast.update(toastId, {
                        render: 'Failed to delete patient',
                        type: 'error',
                        isLoading: false,
                        autoClose: 3000,
                    });
                }




            }
        });



    };


    const deleteMultiplePatients = async (payload) => {
        const toastId = toast.loading('Removing Patients...');
        try {
            const res = await axiosSecure.post(`/patient-information/multiple/delete`, payload);
            if (res) {
                // Remove all patients whose _id is in the payload.ids array
                setPatients((prevPatients) =>
                    prevPatients.filter(patient => !payload.ids.includes(patient.id))
                );

                queryClient.invalidateQueries(['statistics']);
                toast.update(toastId, {
                    render: 'Deleted successfully',
                    type: 'success',
                    isLoading: false,
                    autoClose: 3000,
                });
            }
        } catch (error) {
            console.error(error);
            toast.update(toastId, {
                render: 'Failed to delete patients',
                type: 'error',
                isLoading: false,
                autoClose: 3000,
            });
        }
    };



    // Function to edit a patient 
    const editPatient = async (id, data) => {
        const toastId = toast.loading('Editing Patient...');
        try {
            const res = await axiosSecure.put(`/patient-information/${id}`, data);
            if (res) {
                queryClient.invalidateQueries(['statistics']);
                queryClient.invalidateQueries(['fetchedData']);

                // Invalidate the patients query to refetch the updated list

                // // Optimistically update the patients state
                // setPatients((prevPatients) =>
                //     prevPatients.map((patient) =>
                //         patient._id === id ? { ...patient, ...data } : patient
                //     )
                // );

                toast.update(toastId, {
                    render: 'Updated successfully',
                    type: 'success',
                    isLoading: false,
                    autoClose: 3000,
                });
            }
        } catch (error) {
            console.log(error);
            toast.update(toastId, {
                render: 'Failed to delete patient',
                type: 'error',
                isLoading: false,
                autoClose: 3000,
            });
        }
    };


    // ***Task related functions******

    // Function to update task status 
    const updateTaskStatus = async (id, title) => {
        console.log('Status updated.')
        const toastId = toast.loading('Updating task...');
        const payload = { title };
        try {
            const res = await axiosSecure.post(`/patient-information/tasks/toggle/${id}`, payload);
            if (res) {
                queryClient.invalidateQueries(['statistics']);
                queryClient.invalidateQueries(['fetchedData']);

                toast.update(toastId, {
                    render: 'Updated successfully',
                    type: 'success',
                    isLoading: false,
                    autoClose: 3000,
                });
            }

        } catch (error) {
            console.log(error);
            toast.update(toastId, {
                render: 'Failed to update task',
                type: 'error',
                isLoading: false,
                autoClose: 3000,
            });
        }
    };

    // Function to set initial patients
    const setInitialPatients = (initialPatients) => {
        setPatients(initialPatients);
    };

    // Function to add task 

    const addCustomTask = async (taskName) => {
        const toastId = toast.loading('Adding Task...');
        const payload = { title: taskName, status: 'pending' };

        try {
            const res = await axiosSecure.post(`/custom-tasks/store`, payload);
            if (res?.data?.data) {
                queryClient.invalidateQueries(['customTasks']); // Refetch the updated task list

                toast.update(toastId, {
                    render: "Task added successfully",
                    type: 'success',
                    isLoading: false,
                    autoClose: 3000,
                });
            }
        } catch (error) {
            toast.update(toastId, {
                render: error?.response?.data?.message || 'Failed to add task',
                type: 'error',
                isLoading: false,
                autoClose: 3000,
            });
        }
    };

    // Fetch custom tasks and merge with default task list
    const { data: fetchedCustomTasks } = useQuery({
        queryKey: ['customTasks'],
        queryFn: async () => {
            const res = await axiosSecure.get(`/custom-tasks`);
            return res?.data?.data || []; // Ensure it's always an array
        },
        enabled: !!user, // Only fetch if `user` is present
    });

    // Set task list when data is fetched
    useEffect(() => {
        if (fetchedCustomTasks) {
            const updatedCustomTasks = fetchedCustomTasks.map(task => ({
                ...task,
                status: 'pending'  // Adding status property
            }));

            setTaskList([...tasks, ...updatedCustomTasks]); // Merge with predefined tasks
        }
    }, [fetchedCustomTasks]);


    const deleteCustomTask = async (id) => {
        console.log(id);
        const toastId = toast.loading('Deleting task...');
        try {
            const res = await axiosSecure.delete(`/custom-tasks/delete/${id}`);
            if (res) {
                queryClient.invalidateQueries(['statistics']);
                queryClient.invalidateQueries(['fetchedData']);

                toast.update(toastId, {
                    render: 'Deleted successfully',
                    type: 'success',
                    isLoading: false,
                    autoClose: 3000,
                });
            }
        } catch (error) {
            toast.update(toastId, {
                render: 'Failed to delete task',
                type: 'error',
                isLoading: false,
                autoClose: 3000,
            });
        }
    };

    const updateCustomTask = async (id, title) => {
        console.log(id, title);

        const toastId = toast.loading('Updating task...');
        const payload = { title };
        try {
            const res = await axiosSecure.post(`/custom-tasks/update/${id}`, payload);
            if (res) {
                queryClient.invalidateQueries(['statistics']);
                queryClient.invalidateQueries(['fetchedData']);

                toast.update(toastId, {
                    render: 'Updated successfully',
                    type: 'success',
                    isLoading: false,
                    autoClose: 3000,
                });
            }
        } catch (error) {
            toast.update(toastId, {
                render: 'Failed to delete task',
                type: 'error',
                isLoading: false,
                autoClose: 3000,
            });
        }
    };




    // React Query to fetch statistics
    const { data: statsData } = useQuery({
        queryKey: ['statistics'],
        queryFn: async () => {
            // console.log('Fetching statistics...');
            const res = await axiosSecure.get('/patient-stats');
            return res?.data;
        },
        enabled: !!user, // Only fetch if `user` is present
    });

    const { data: fetchedData, isLoading, refetch: refetchPatientData } = useQuery({
        queryKey: ["fetchedData", currentPage],
        queryFn: async () => {
            const res = await axiosSecure.get(`/patient-information?page=${currentPage}`);
            setInitialPatients(res?.data?.data);
            // console.log('fetching Data again');
            // console.log(res?.data?.data);
            return res?.data;
        },
        enabled: !!user, // Only fetch if `user` is present
    });



    // Set statistics when data is fetched
    useEffect(() => {
        if (statsData) {
            setStatistics(statsData);
        }
    }, [statsData]);


    // search function 
    const handleSearch = async (query) => {
        const toastId = toast.loading('Searching patient...')
        setSearchQuery(query);
        setPriorityFilter(null);
        if (query) {
            const res = await axiosSecure.post(`/search?search=${query}`);
            setPatients(res?.data?.data || []);

            toast.update(toastId, {
                render: 'Search Completed',
                type: 'success',
                isLoading: false,
                autoClose: 3000,
            })
        } else {
            toast.update(toastId, {
                render: 'No such patients',
                type: 'error',
                isLoading: false,
                autoClose: 3000,
            });

        }
    }

    const clearSearch = async () => {
        // queryClient.invalidateQueries(['fetchedData']);
        formRef.current.reset();

        const toastId = toast.loading('Reloading all data...');
        try {
            const res = await axiosSecure.get(`/patient-information?page=${currentPage}`);
            setPatients(res?.data?.data || []);
            toast.update(toastId, {
                render: 'All Data Fetching Completed',
                type: 'success',
                isLoading: false,
                autoClose: 3000,
            })
            setSearchQuery(null);
            setPriorityFilter(null);
        } catch (error) {
            toast.update(toastId, {
                render: 'something went wrong',
                type: 'error',
                isLoading: false,
                autoClose: 3000,
            });
        }


    }

    // filter funciton 
    const handleFilter = async (priorityId) => {
        const toastId = toast.loading('Filtering patient...');
        setPriorityFilter(priorityId);
        setSearchQuery('');
        if (priorityId) {
            const res = await axiosSecure.get(`/patient-information?page=${currentPage}&priority_id=${priorityId}`);
            setPatients(res?.data?.data || []);

            toast.update(toastId, {
                render: 'Filter Completed',
                type: 'success',
                isLoading: false,
                autoClose: 3000,
            })
        } else {
            toast.update(toastId, {
                render: 'No category like this',
                type: 'error',
                isLoading: false,
                autoClose: 3000,
            });
            clearSearch();
        }
    }

    const data = { patients, setPatients, refetchPatientData, addPatient, setInitialPatients, statistics, setStatistics, deletePatient, deleteMultiplePatients, editPatient, updateTaskStatus, taskList, setTaskList, currentPage, setCurrentPage, fetchedData, isLoading, addCustomTask, deleteCustomTask, updateCustomTask, handleSearch, searchQuery, clearSearch, handleFilter, priorityFilter, formRef };
    return (
        <PatientContext.Provider value={data}>
            {children}
        </PatientContext.Provider>
    );
};

export default PatientProvider;