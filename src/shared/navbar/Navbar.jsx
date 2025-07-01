import { Input } from "@/components/ui/input";
import logo from '../../assets/images/DoDoc.png';
import logo2 from '../../assets/images/favicon.png';
import user from '../../assets/images/user.png';
import { Button } from "@/components/ui/button";
import { IoMdArrowDropdown } from "react-icons/io";
import { CiSearch } from "react-icons/ci";

import silver from '@/assets/images/reward/silver.png';
import bronze from '@/assets/images/reward/bronze.png';
import gold from '@/assets/images/reward/gold.png';
import platinum from '@/assets/images/reward/platinum.png';

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useMutation } from "@tanstack/react-query";
import useAxiosSecure from "@/hooks/useAxiosSecure";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { toast } from "react-toastify";
import { useState } from "react";
import { usePatientHook } from "@/hooks/usePatientHook";
import HoverText from "@/components/common/HoverText";

const Navbar = () => {
  const { user, setUser } = useAuth();
  const axiosSecure = useAxiosSecure();
  const navigate = useNavigate();
  const { statistics, setPatients, setStatistics, handleSearch, formRef } = usePatientHook();

  const awards = [
    { level: "Platinum", threshold: 1000, image: platinum },
    { level: "Gold", threshold: 500, image: gold },
    { level: "Silver", threshold: 250, image: silver },
    { level: "Bronze", threshold: 50, image: bronze },
  ];

  const unlockedAward = awards.find(award => statistics?.lifetime_total_patient >= award.threshold);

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

  const handleSubmit = (event) => {
    event.preventDefault();
    const form = event.target;
    const ward = form.ward.value;
    // console.log(ward);

    handleSearch(ward);

  }

  return (
    <header className="border-b shadow-sm">
      <div className="lg:flex justify-between w-11/12 mx-auto py-4 items-center space-y-5 lg:space-y-0 ">
        <div className="ml-20 lg:ml-0">
          <Link to={'/home'}>
            <img src={logo} alt="" />
          </Link>
        </div>
        <div className="lg:w-1/2 mx-auto ">
          <form ref={formRef} onSubmit={handleSubmit}>
            <div className="flex lg:w-1/2 mx-auto items-center space-x-2 relative">
              <Input className="rounded-3xl py-4" type="text" name="ward" placeholder="Patient Ward No" />
              <CiSearch className="text-2xl absolute" />
              <Button className="absolute right-0 rounded-3xl bg-primary" type="submit">Search</Button>
            </div>
          </form>
        </div>
        <div className="flex justify-center items-center gap-2 ">
          {/* Conditional Rendering for Rewards */}
          <div className="flex justify-center items-center gap-2">
            {awards.map((award, index) => {
              const unlocked = statistics?.lifetime_total_patient >= award.threshold;
              return (
                <div key={index} className="relative group">
                  {/* <img
                    src={award.image}
                    alt={award.level}
                    className={`w-10 h-10 ${unlocked ? '' : 'grayscale opacity-40'}`}
                  /> */}
                  <HoverText image={award.image} className={unlocked ? '' : 'grayscale opacity-40'}/>
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 text-xs bg-black text-white px-1 rounded opacity-0 group-hover:opacity-100 transition">
                    {award.level}
                  </span>
                </div>
              );
            })}
          </div>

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
                <Link to={'/home/profile'}><DropdownMenuItem>Edit Profile</DropdownMenuItem></Link>
                <DropdownMenuItem onClick={handleSignOut}>Logout</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;