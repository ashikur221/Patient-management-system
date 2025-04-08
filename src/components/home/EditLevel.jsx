import { useState } from "react";
import { IoMdArrowDropdown } from "react-icons/io";
import IconUrgency from "../icons/IconUrgency";
import { Controller } from "react-hook-form";

const EditLevel = ({ priorities, control, name, selectedPriority }) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <Controller
            name={name} // Name of the field in the form
            control={control} // Pass the control prop from react-hook-form
            defaultValue={selectedPriority || ""} // Default value for the dropdown
            render={({ field }) => {
                // Find the selected priority object based on the field value
                const selectedPriorityObj = priorities.find(
                    (priority) => priority.id === field.value
                );

                return (
                    <div className="relative">
                        {/* Dropdown Trigger */}
                        <div
                            onClick={() => setIsOpen(!isOpen)}
                            className="w-full px-3 py-2 border text-gray-400 shadow-sm border-gray-300 rounded-xl bg-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-400 appearance-none flex items-center justify-between cursor-pointer"
                        >
                            <div className="flex gap-4">
                                <IconUrgency />
                                {/* Display selected priority or placeholder */}
                                {selectedPriorityObj ? (
                                    <div className="flex items-center">
                                        <span style={{ color: selectedPriorityObj.colorCode }}>⬤</span>
                                        <span className="ml-2">{selectedPriorityObj.title}</span>
                                    </div>
                                ) : (
                                    "Urgency Level"
                                )}
                            </div>
                            <IoMdArrowDropdown className="text-lg text-black" />
                        </div>

                        {/* Dropdown Options */}
                        {isOpen && (
                            <div className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-xl shadow-lg">
                                {priorities.map((priority) => (
                                    <div
                                        key={priority.id}
                                        onClick={() => {
                                            field.onChange(priority.id); // Update the form value
                                            setIsOpen(false); // Close the dropdown
                                        }}
                                        className="px-4 py-2 hover:bg-gray-100 cursor-pointer flex items-center"
                                    >
                                        {/* Apply color to the circle only */}
                                        <span style={{ color: priority.colorCode }}>⬤</span>
                                        <span className="ml-2">{priority.title}</span>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                );
            }}
        />
    );
};

export default EditLevel;