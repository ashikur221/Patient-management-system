import logo from '@/assets/images/DoDoc.png';
import { IoMdMenu } from 'react-icons/io';
import { TiThMenuOutline } from 'react-icons/ti';
import MobileDrawer from './MobileDrawer';
import { NavLink } from 'react-router-dom';


const MobileNav = () => {
    const navLinkClass = ({ isActive }) => {
        return isActive ? 'text-[#003469] font-bold' : 'text-black'
    }
    return (
        <div>
            <div className="my-5 px-5">
                <div className=" py-4 flex items-center justify-between gap-4">
                    <div className="">
                        <img src={logo} alt="" />
                    </div>

                    <div className="hidden sm:block">
                        <ul className='text-black flex gap-5 lg:gap-5'>
                            <NavLink className={navLinkClass} to={'/'}>Home</NavLink>
                            <NavLink className={navLinkClass} to={'/about'}>About</NavLink>
                            <NavLink className={navLinkClass} to={'/contact'}>Contact Us</NavLink>
                            <NavLink className={navLinkClass} to={'/faq'}>FAQ</NavLink>
                        </ul>
                    </div>

                    <div className="text-black  sm:hidden">
                        <MobileDrawer />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MobileNav;