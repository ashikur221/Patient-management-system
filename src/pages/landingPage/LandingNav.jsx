import { NavLink } from 'react-router-dom';
import logo from '/images/logo.png';
import { CiSearch } from 'react-icons/ci';

const LandingNav = () => {
    return (
        <div>
            <div className="bg-[#0071e4]">
                <div className="w-10/12 mx-auto py-4 flex items-center justify-between">
                    <div className="">
                        <img src={logo} alt="" />
                    </div>
                    <div className="">
                        <ul className='text-white flex gap-10'>
                            <NavLink>About</NavLink>
                            <NavLink>To Do</NavLink>
                            <NavLink>Patient</NavLink>
                            <NavLink>Task</NavLink>
                            <NavLink>Community</NavLink>
                        </ul>
                    </div>
                    <div className="text-white flex gap-3">
                        <button className='flex items-center gap-1'>Search<CiSearch /></button>
                        <button className='bg-white text-[#0071e4] py-2 px-4 rounded-lg'>Join DoDoc</button>
                        <button className='border text-white py-2 px-4 rounded-lg'>Join DoDoc</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LandingNav;