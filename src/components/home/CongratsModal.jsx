import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
} from "@/components/ui/alert-dialog"

import titleImg from "../../assets/images/silver.png"
import congrats from "../../assets/images/🎖️ Congratulations!.png"
import { IoIosClose } from "react-icons/io";
import { Button } from "../ui/button";

const CongratsModal = () => {
    return (
        <div>
            <AlertDialog>
                <AlertDialogTrigger>congrats</AlertDialogTrigger>
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle className="relative">
                            <div className="">
                                <img className=" mx-auto" src={titleImg} alt="" />
                                <img className="mx-auto" src={congrats} alt="" />
                            </div>
                            <div className="absolute top-0 right-0">
                                <AlertDialogCancel className='border-0'>
                                    <IoIosClose className="bg-gray-200 text-2xl rounded-full" />
                                </AlertDialogCancel>
                            </div>
                        </AlertDialogTitle>
                        <AlertDialogDescription className="space-y-10">
                            <p className="text-center text-[16px]">
                                You’ve added <span className="text-blue-500 font-bold">50</span> patients! <br />
                                You have unlocked the <span className="text-blue-500 font-bold">Silver Stethoscope</span> Badge for your dedication. Keep going to achieve the Gold Badge!
                            </p>

                            <AlertDialogAction className="w-full bg-primary text-white py-2 rounded-3xl hover:bg-blue-900">
                               Continue
                            </AlertDialogAction>
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>

                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>

        </div>
    );
};

export default CongratsModal;