/* eslint-disable react/prop-types */
import React, { useState } from 'react';
import { Button, Flex, Modal } from 'antd';
import IconFile from '../icons/IconFile';
import { TiDelete } from 'react-icons/ti';
import IconWhiteFile from '../icons/IconWhiteFile';
import EditNotes from '../editPatient/EditNotes';
import ExtraNotes from '../addExtraNotes/ExtraNotes';
const NoteShow = ({ NoOfNotes, notes, id }) => {
    // console.log('notes passed to NoteShow',notes)
    const [openResponsive, setOpenResponsive] = useState(false);
    return (
        <Flex vertical gap="middle" align="flex-start">

            {/* Responsive onClick={() => setOpenResponsive(true)} */}
            <div onClick={() => setOpenResponsive(true)} className='cursor-pointer flex items-center gap-2' type="" >
                {NoOfNotes} <IconFile />
            </div>
            <Modal
                title="Taken Notes"
                centered
                open={openResponsive}
                onOk={() => setOpenResponsive(false)}
                onCancel={() => setOpenResponsive(false)}
                footer={null}
                width={{
                    xs: '90%',
                    sm: '80%',
                    md: '70%',
                    lg: '60%',
                    xl: '50%',
                    xxl: '40%',
                }}
            >
                <div className="">
                    {
                        notes?.length === 0 ?
                            <p className="text-red-600">No notes found</p>
                            :
                            <>
                                <div className="mt-4 grid grid-cols-2 gap-2">
                                    {notes?.map((note, index) => (
                                        <div key={index} className="bg-[#b0d6fe] text-black p-4 rounded-lg mb-2 relative">
                                            <p className="text-sm md:text-xl">{note}</p>
                                            <button
                                                // onClick={() => handleRemoveNote(index)}
                                                className="absolute top-1 right-1 text-gray-600 hover:text-red-600"
                                            >
                                                {/* <TiDelete className="text-xl text-primary" /> */}
                                            </button>
                                        </div>
                                    ))}

                                </div>
                            </>

                    }

                    <div className=" my-10">
                        <ExtraNotes id={id} alreadyNotes={notes} setOpenResponsive={setOpenResponsive} />
                    </div>
                    {/* <div className="flex justify-end">
                        <button
                            type="button"
                            // onClick={handleAddNote}
                            className=" bottom-4 right-2 bg-[#007cfb] text-white px-3 rounded-3xl hover:bg-blue-700 flex items-center gap-2 text-[15px] py-3"
                        >
                            + Add Note <IconWhiteFile />
                           
                        </button>
                    </div> */}
                </div>
            </Modal>
        </Flex>
    );
};
export default NoteShow;