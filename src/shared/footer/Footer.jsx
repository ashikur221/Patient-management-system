import { Link, NavLink } from 'react-router-dom';
import logo from '@/assets/images/DoDoc.png';
import { CiSearch } from 'react-icons/ci';
import CommonBtn from '@/components/common/CommonBtn';
import { FaLinkedin, FaTwitter } from 'react-icons/fa';
import { TiSocialFacebook } from 'react-icons/ti';
const Footer = () => {
  const navLinkClass = ({ isActive }) => {
    return isActive ? 'text-[#003469] font-bold' : 'text-black'
  }

  return (
    <div className='border-t mt-20 w-11/12 mx-auto'>
      <div className="  ">
        <div className=" py-4 flex items-center justify-between gap-4">
          <div className="">
            <Link to={'/'}>
              <img src={logo} alt="" />
            </Link>
          </div>
          <div className="hidden md:block">
            {/* <ul className='text-black flex gap-2 lg:gap-5'>
              <NavLink className={navLinkClass} to={'/'}>Terms</NavLink>
              <NavLink className={navLinkClass} to={'/'}>Privacy</NavLink>
              <NavLink className={navLinkClass} to={'/'}>Cookies</NavLink>
            </ul> */}
          </div>
          {/* <div className="text-white flex gap-3">


            <div className="border-2 rounded-full p-2 ">
              <FaLinkedin className='text-blue-500' />
            </div>

            <div className="border-2 rounded-full p-2 ">
              <TiSocialFacebook className='text-blue-500' />
            </div>

            <div className="border-2 rounded-full p-2 ">
              <FaTwitter className='text-blue-500' />
            </div>

          </div> */}
        </div>
      </div>
    </div>
  );
};

export default Footer;