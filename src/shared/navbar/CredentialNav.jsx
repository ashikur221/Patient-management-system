import { Input } from "@/components/ui/input"
import logo from '../../assets/images/DoDoc.png';
import logo2 from '../../assets/images/favicon.png';
import user from '../../assets/images/user.png';
import { Button } from "@/components/ui/button";
import { IoMdArrowDropdown } from "react-icons/io";
import { CiSearch } from "react-icons/ci";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Link } from "react-router-dom";


const CredentialNav = () => {
  return (
    <header>
      <div className="lg:flex justify-between  py-4 items-center space-y-5 lg:space-y-0 w-11/12 mx-auto">
        <div className="ml-20 lg:ml-0">
          <Link to={'/'}>
            <img src={logo} alt="" />
          </Link>
        </div>
        <div className="lg:w-1/2 mx-auto ">
          <div className="flex lg:w-1/2 mx-auto items-center space-x-2 relative">
            {/* <Input className="rounded-3xl py-4" type="email" placeholder="Patient bed no" />
            <CiSearch className="text-2xl absolute" />
            <Button className="absolute right-0 rounded-3xl bg-primary" type="submit">Search</Button> */}
          </div>
        </div>
        <div className="flex justify-center items-center gap-2 ">
          {/* <img src={logo2} className="w-12" alt="" /> */}


          <div className="mt-2">
            {/* <DropdownMenu>
              <DropdownMenuTrigger>
                <div className="flex items-center justify-center gap-3">
                  <img src={user} className="w-12" alt="" />
                  <div className="text-left">
                    <p className="font-bold">Sabrina Spellmen</p>
                    <p className="text-gray-500">sabrina@gmail.com</p>
                  </div>
                  <IoMdArrowDropdown className="text-2xl" />
                </div>
              </DropdownMenuTrigger>

              <DropdownMenuContent className="w-52">
                <DropdownMenuLabel>My Account</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem>Edit Profile</DropdownMenuItem>
                <DropdownMenuItem>Privacy policy</DropdownMenuItem>
                <DropdownMenuItem>Terms and Condition</DropdownMenuItem>
                <DropdownMenuItem>Logout</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu> */}
          </div>
        </div>
      </div>
    </header>
  );
};

export default CredentialNav;
