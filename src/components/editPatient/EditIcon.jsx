import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import IconPatient from "../icons/IconPatient";
import { TiDelete } from "react-icons/ti";
import { categories } from "@/lib/data/categories";

// eslint-disable-next-line react/prop-types
const EditIcon = ({ show, watch, setShow, setValue, selectedCategoryObj }) => {
    console.log(selectedCategoryObj);
    

    
    const selectedIcon = watch("icon");
    const modelRef = useRef(null);

    // Update form state when `selectedCategory` changes
    useEffect(() => {
        if (selectedCategoryObj) {
            setValue("icon", selectedCategoryObj);
        }
    }, [selectedCategoryObj, setValue]);

    // Function to handle icon selection
    const handleIconSelect = (icon) => {
        setValue("icon", icon); // Update form state
        setShow(false); // Close modal
    };

    // Handle clicking outside the modal
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (modelRef.current && !modelRef.current.contains(event.target)) {
                setShow(false);
            }
        };

        if (show) {
            document.addEventListener("mousedown", handleClickOutside);
        }

        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [show]);

    return (
        <div>
            {/* Icon part */}
            <div className="relative">
                <div className="flex flex-col items-center mb-4">
                    <label
                        onClick={() => setShow(!show)}
                        className="w-32 h-32 border border-gray-300 shadow-sm bg-gray-200 rounded-full flex items-center justify-center cursor-pointer relative"
                    >
                        <div className="flex flex-col items-center">
                            {selectedIcon ? (
                                <div className="rounded-full flex items-center justify-center bg-blue-600">
                                    <img src={selectedIcon.image} alt="icon" className="w-20 h-20 rounded-full" />
                                </div>
                            ) : (
                                <div>
                                    <div className="mx-auto ml-3">
                                        <IconPatient />
                                    </div>
                                    <span className="text-[12px] text-gray-500">Choose an icon</span>
                                </div>
                            )}
                        </div>
                    </label>
                </div>

                {/* Icon selection modal */}
                <div
                    ref={modelRef}
                    className={`bg-white shadow-lg absolute z-10 right-14 border w-10/12 px-10 py-5 rounded-3xl transition-all ease-in-out duration-300 transform ${
                        show ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-5 scale-95 pointer-events-none"
                    }`}
                >
                    <label className="mb-2">
                        <div className="border-b-2 my-5 text-2xl font-semibold py-3 flex justify-between">
                            <p>Choose an icon</p>
                            <TiDelete onClick={() => setShow(!show)} className="text-3xl text-primary cursor-pointer" />
                        </div>
                    </label>

                    {/* Grid of Icons */}
                    <div className="grid grid-cols-5 gap-4">
                        {categories.map((icon) => (
                            <div
                                key={icon.id}
                                onClick={() => handleIconSelect(icon)}
                                className={`w-16 h-16 flex items-center justify-center cursor-pointer rounded-full ${
                                    selectedIcon?.id === icon.id ? "bg-blue-600" : "bg-gray-200"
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

export default EditIcon;
