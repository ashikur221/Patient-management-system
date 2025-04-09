import { Link, NavLink } from 'react-router-dom';
import logo from '@/assets/images/DoDoc.png';
import { CiSearch } from 'react-icons/ci';
import CommonBtn from '@/components/common/CommonBtn';

const LandingNav = () => {
    const navLinkClass = ({ isActive }) => {
        return isActive ? 'text-[#003469] font-bold' : 'text-black'
    }
    return (
        <div>
            <div className="my-5 w-11/12 mx-auto">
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
                </div>
            </div>
        </div>
    );
};

export default LandingNav;