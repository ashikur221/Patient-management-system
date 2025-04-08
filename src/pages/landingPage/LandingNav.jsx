import { NavLink } from 'react-router-dom';
import logo from '@/assets/images/DoDoc.png';
import { CiSearch } from 'react-icons/ci';
import CommonBtn from '@/components/common/CommonBtn';

const LandingNav = () => {
    const navLinkClass = ({ isActive }) => {
        return isActive ? 'text-[#003469] font-bold' : 'text-black'
    }
    return (
        <div>
            <div className="my-5">
                <div className=" py-4 flex items-center justify-between gap-4">
                    <div className="">
                        <img src={logo} alt="" />
                    </div>
                    <div className="">
                        <ul className='text-black flex gap-2 lg:gap-5'>
                            <NavLink className={navLinkClass} to={'/'}>Home</NavLink>
                            <NavLink className={navLinkClass} to={'/about'}>About</NavLink>
                            <NavLink className={navLinkClass} to={'/contact'}>Contact Us</NavLink>
                            <NavLink className={navLinkClass} to={'/faq'}>FAQ</NavLink>
                        </ul>
                    </div>
                    <div className="text-white flex gap-3">
                        <button className='flex items-center gap-1'>Search<CiSearch /></button>
                        <CommonBtn className='py-2 bg-white  px-6 text-primary font-semibold border-primary'>
                            Sign In
                        </CommonBtn>
                        <CommonBtn className='py-2  px-10 text-white border-2 bg-primary border-primary'>
                            Join
                        </CommonBtn>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LandingNav;