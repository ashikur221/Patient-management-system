import { Link } from "react-router-dom";
import CommonBtn from "../common/CommonBtn";
import CommonTitle from "../common/CommonTitle";
import dashboard from "@/assets/images/dashboard1.png"
import frame from "@/assets/images/bgframe.png"

const Banner = () => {
    return (
        <div>
            {/* Top banner  */}
            <div className="md:mt-32">
                <div className="">



                    <div className="flex flex-col md:flex-row items-center gap-3">
                        <div className="left-text-section w-full md:w-[75%] space-y-4 xl:space-y-8 ">
                            <CommonTitle className=' text-white lg:text-[24px]'>
                                # The To-Do list specially designed for doctors!
                            </CommonTitle>
                            <div
                                className="border-l-4 my-3 px-2 md:text-[25px] lg:text-[34px] 2xl:text-[64px] font-semibold border-primary"
                                style={{
                                    background: 'linear-gradient(90deg, rgba(0, 52, 105, 0.12) 0%, rgba(0, 103, 207, 0.00) 100%)'
                                }}
                            >
                                Your Dashboard to Track Patients
                            </div>

                            <div
                                className="my-3  px-2 md:text-[25px] lg:text-[34px] 2xl:text-[64px] font-semibold"

                            >
                                and <span
                                    className="border-primary border-l-4 px-2 py-2"
                                    style={{
                                        background: 'linear-gradient(90deg, rgba(0, 52, 105, 0.12) 0%, rgba(0, 103, 207, 0.00) 100%)'
                                    }}
                                >
                                    Manage Tasks Effortlessly
                                </span>
                            </div>
                        </div>
                        <div className="right-text-section w-full md:w-[35%] ">
                            <p className="text-gray-500 text-[12px] lg:text-[24px] md:w-10/12">
                                Dodoc – Stay Organized, Stay Focused  and Efficient — streamlining your clinic’s workflow, tracking patient progress,  and managing tasks with ease.
                            </p>
                            <Link to={'/about'}>
                                <CommonBtn className="px-12 py-2 bg-primary text-white mt-5">
                                    Learn More
                                </CommonBtn>
                            </Link>
                        </div>
                    </div>


                </div>
            </div>

            {/* main banner  */}

                <img src={dashboard} alt="" className="mt-10 lg:mt-40 w-full" />

            <img src={frame} alt="" className="absolute left-0 top-0 -z-10" />
        </div>
    );
};

export default Banner;