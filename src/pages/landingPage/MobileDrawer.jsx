import { Drawer } from 'antd';
import React, { useState } from 'react';
import { IoMdClose, IoMdMenu } from 'react-icons/io';
import logo from '@/assets/images/DoDoc.png';
import { Link, NavLink } from 'react-router-dom';
import CommonBtn from '@/components/common/CommonBtn';

const MobileDrawer = () => {
    const [open, setOpen] = useState(false);
    const showDrawer = () => {
        setOpen(true);
    };
    const onClose = () => {
        setOpen(false);
    };



    return (
        <>
            {/* Mobile Menu Button */}
            <div className=" px-4 flex flex-row-reverse md:flex-row justify-between md:justify-around items-center ">
                <button
                    type="text"
                    className="text-3xl px-0 text-black"
                    onClick={showDrawer}
                >
                    <IoMdMenu />
                </button>



            </div>

            {/* Mobile Drawer */}
            <Drawer
                placement="left"
                closable={false}
                onClose={onClose}
                open={open}
                width={280}
                className="p-0"
            >
                {/* Close Button */}
                <div className="flex justify-between items-center px-4 py-3 border-b">
                    <img src={logo} className="w-[136px]" alt="" />

                    <button type="text" className="text-2xl px-0 " onClick={onClose}>
                        <IoMdClose />
                    </button>
                </div>

                {/* Navigation Links */}
                <nav className="flex flex-col gap-1 px-4 py-5">
                    <NavLink
                        to={"/"}
                        className={({ isActive }) =>
                            `py-2 text-lg font-medium transition-all ${isActive ? "text-primary font-semibold" : "text-gray-600"
                            }`
                        }
                        onClick={onClose}
                    >
                        Home
                    </NavLink>
                    <NavLink
                        to={"/about"}
                        className={({ isActive }) =>
                            `py-2 text-lg font-medium transition-all ${isActive ? "text-primary font-semibold" : "text-gray-600"
                            }`
                        }
                        onClick={onClose}
                    >
                        About
                    </NavLink>

                    <NavLink
                        to={"/contact"}
                        className={({ isActive }) =>
                            `py-2 text-lg font-medium transition-all ${isActive ? "text-primary font-semibold" : "text-gray-600"
                            }`
                        }
                        onClick={onClose}
                    >
                        Contact Us
                    </NavLink>
                    <NavLink
                        to={"/faq"}
                        className={({ isActive }) =>
                            `py-2 text-lg font-medium transition-all ${isActive ? "text-primary font-semibold" : "text-gray-600"
                            }`
                        }
                        onClick={onClose}
                    >
                        FAQ
                    </NavLink>


                </nav>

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





            </Drawer>
        </>
    );
};

export default MobileDrawer;