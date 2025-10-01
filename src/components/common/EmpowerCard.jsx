import impower from '@/assets/images/impower.png';
import FirstTitle from './FirstTitle';
import CommonDescription from './CommonDescription';
import CommonBtn from './CommonBtn';

const EmpowerCard = () => {
    return (
        <div className="">
            <div className="bg-[#e6f2ff] flex flex-col md:flex-row px-5  sm:px-10 md:px-20 relative overflow-visible">
                {/* Left Content */}
                <div className="w-full md:w-1/2  z-10 pb-5">
                    <FirstTitle className="italic ">
                        Empower your <br /> practice with Dodoc
                    </FirstTitle>
                    <CommonDescription className="mt-4">
                        The intuitive tool designed to simplify patient management and task tracking, so you can focus on what truly matters.
                    </CommonDescription>
                    {/* <CommonBtn className="text-white bg-primary px-4 py-3 mt-6">
                        Download DoDoc App
                    </CommonBtn> */}
                </div>

                {/* Right Image */}
                <div className=" md:w-1/2 flex justify-center md:justify-end mt-8 md:-mt-16 max-w-xs sm:max-w-md md:max-w-lg h-auto object-contain">
                    <img src={impower} alt="Empower Illustration" className="w-full max-w-xs sm:max-w-md md:max-w-lg" />
                </div>
            </div>
        </div>
    );
};

export default EmpowerCard;
