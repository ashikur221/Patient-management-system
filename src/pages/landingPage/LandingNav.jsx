import { Link, NavLink, useNavigate } from 'react-router-dom';
import logo from '@/assets/images/DoDoc.png';
import { CiSearch } from 'react-icons/ci';
import { IoMdArrowDropdown } from "react-icons/io";
import CommonBtn from '@/components/common/CommonBtn';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useAuth } from '@/hooks/useAuth';
import { usePatientHook } from '@/hooks/usePatientHook';
import { toast } from 'react-toastify';
import { useMutation } from '@tanstack/react-query';
import useAxiosSecure from '@/hooks/useAxiosSecure';

const LandingNav = () => {

    const { user, setUser } = useAuth();
    const { statistics, setPatients, setStatistics, handleSearch, formRef } = usePatientHook();

    const navigate = useNavigate();
    const axiosSecure = useAxiosSecure();

    const logOutMutation = useMutation({
        mutationFn: async () => {
            const response = await axiosSecure.post("/logout");
            return response.data;
        },
        onSuccess: (response) => {
            toast.success(response.message);
            navigate('/');
            setUser(null);
        },
        onError: (error) => {
            console.log(error);
            const errorMessage =
                error.response?.data?.error || error.message || "Something went wrong, try again later";
            toast.error(errorMessage);
        },
    });

    const handleSignOut = () => {
        const toastId = toast.loading("Logging out...");
        logOutMutation.mutate(undefined, {
            onSettled: () => {
                toast.dismiss(toastId);
                setPatients([]);
                setStatistics(null);
                setUser(null);
            },
        });
    };


    const navLinkClass = ({ isActive }) => {
        return isActive ? 'text-[#003469] font-bold' : 'text-black'
    }
    return (
        <div>
            <div className="mb-5 w-11/12 mx-auto">
                <div className=" py-4 flex items-center justify-between gap-4">
                    <div className="">
                        <Link to={'/'}>
                            <img src={logo} alt="" />
                        </Link>
                    </div>
                    <div className="">
                        <ul className='text-black flex gap-2 lg:gap-5'>
                            <NavLink className={navLinkClass} to={'/'}>Home</NavLink>
                            <NavLink className={navLinkClass} to={'/about'}>About</NavLink>
                            <NavLink className={navLinkClass} to={'/contact'}>Contact Us</NavLink>
                            <NavLink className={navLinkClass} to={'/faq'}>FAQ</NavLink>
                        </ul>
                    </div>

                    {
                        user ? (
                            <div className="mt-2">
                                <DropdownMenu>
                                    <DropdownMenuTrigger>
                                        <div className="flex items-center justify-center gap-3">
                                            <img src={user?.avatar} className="w-12 rounded-full" alt="" />
                                            <div className="text-left">
                                                <p className="font-bold">Your Points: {statistics?.lifetime_total_patient}</p>
                                                <p className="font-bold">{user?.name}</p>
                                            </div>
                                            <IoMdArrowDropdown className="text-2xl" />
                                        </div>
                                    </DropdownMenuTrigger>

                                    <DropdownMenuContent className="w-52">
                                        <DropdownMenuLabel>My Account</DropdownMenuLabel>
                                        <DropdownMenuSeparator />
                                        <Link to={'/home'}><DropdownMenuItem>Dashboard</DropdownMenuItem></Link>
                                        <DropdownMenuItem onClick={handleSignOut}>Logout</DropdownMenuItem>
                                    </DropdownMenuContent>
                                </DropdownMenu>
                            </div>
                        ) :
                            (
                                <div className="text-white flex gap-3">
                                    <Link to={'/signin'}>
                                        <CommonBtn className='py-2 bg-white  px-6 text-primary font-semibold border-primary'>
                                            Sign In
                                        </CommonBtn>
                                    </Link>
                                    <Link to={'/signup'}>
                                        <CommonBtn className='py-2  px-10 text-white border-2 bg-primary border-primary'>
                                            Join
                                        </CommonBtn>
                                    </Link>
                                </div>
                            )
                    }





                </div >
            </div >
        </div >
    );
};

export default LandingNav;