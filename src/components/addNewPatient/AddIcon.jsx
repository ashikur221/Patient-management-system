// images of category 
import { TiDelete } from 'react-icons/ti';
import IconPatient from '../icons/IconPatient';
import { useEffect, useRef } from 'react';
import { categories } from '@/lib/data/categories';

const AddIcon = ({ watch, show, setShow, handleIconSelect }) => {

    const selectedIcon = watch("icon"); // Watch the selected icon from the form state


    // Ref for the modal 
    const modalRef = useRef(null);

    // Close modal when clicking outside 
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (modalRef.current && !modalRef.current.contains(event.target)) {
                setShow(false); //close the modal 
            }
        };

        // Add event listener when the modal is open 
        if (show) {
            document.addEventListener("mousedown", handleClickOutside);
        }
        // Cleanup the event listener 
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [show, setShow]);

    return (
        <div>
            {/* Icon part */}
            <div className="relative">
                <div className="flex flex-col items-center mb-4">
                    <label onClick={() => setShow(!show)} className="w-32 h-32 border border-gray-300 shadow-sm bg-gray-200 rounded-full flex items-center justify-center cursor-pointer relative">
                        <div className="flex flex-col items-center">
                            {selectedIcon ? (
                                <div className=" rounded-full flex items-center justify-center bg-blue-600">

                                    <img src={selectedIcon.image} alt="" />
                                </div>
                            ) : (
                                <div>
                                    <div className=" mx-auto ml-3">
                                        <IconPatient />
                                    </div>
                                    <span className="text-[12px] text-gray-500">Choose an icon</span>

                                </div>
                            )}
                        </div>
                    </label>
                </div>

                {/*Show All Icons */}
                <div
                    ref={modalRef}  //Attach the ref to the modal
                    className={`bg-white shadow-lg absolute z-10 md:right-14 border w-full md:w-10/12 px-10 py-5 rounded-3xl transition-all ease-in-out duration-300 transform ${show
                        ? 'opacity-100 translate-y-0 scale-100'
                        :
                        'opacity-0 translate-y-5 scale-95 pointer-events-none'}`}>
                    <div className="flex justify-end">
                        <TiDelete onClick={() => setShow(!show)} className="text-4xl text-primary cursor-pointer" />
                    </div>
                    <label className="mb-2">
                        <div className="border-b-2 my-5 md:text-2xl font-semibold py-2 flex justify-between">
                            <p className="">Choose an icon</p>

                        </div>
                    </label>
                    {/* Use Grid Layout */}
                    <div className="flex flex-wrap gap-4">
                        {categories.map((icon) => (
                            <div
                                key={icon.id}
                                onClick={() => {
                                    handleIconSelect(icon)
                                    setShow(false);
                                }
                                }
                                className={`w-16 h-16 flex items-center justify-center cursor-pointer rounded-full ${selectedIcon?.id === icon.id ? 'bg-blue-600' : 'bg-gray-200'
                                    }`}
                            >
                                <img src={icon.image} alt="icon" className="w-12 h-12" />
                            </div>
                        ))}
                    </div>
                </div>


            </div>
        </div>
    );
};

export default AddIcon;