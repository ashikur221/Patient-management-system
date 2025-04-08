import { useState } from 'react';
import IconWhiteFile from '../icons/IconWhiteFile';
import { TiDelete } from 'react-icons/ti';

const ExtraNotes = () => {
    // all states 
    const [noteText, setNoteText] = useState('');
    const [notes, setNotes] = useState([]);


    // all functions 
    const handleAddNote = () => {
        if (noteText.trim()) {
            setNotes([...notes, noteText]);
            setNoteText('');
        }
    };

    const handleRemoveNote = (index) => {
        const updatedNotes = notes.filter((_, i) => i !== index);
        setNotes(updatedNotes);
    };
    return (
        <div>
            <div>
                {/* Display Added Notes with Cross Button */}
                <div className="-mt-8 grid grid-cols-2 gap-2">
                    {notes.map((note, index) => (
                        <div key={index} className="bg-[#b0d6fe] text-black p-4 rounded-lg mb-2 relative">
                            <p className="md:text-xl">{note}</p>
                            <button
                                onClick={() => handleRemoveNote(index)}
                                className="absolute top-1 right-1 text-gray-600 hover:text-red-600"
                            >
                                <TiDelete className="text-xl text-primary" />
                            </button>
                        </div>
                    ))}
                </div>
                <div className="mt-4 relative">
                    <label className="text-gray-600 font-medium">Additional Note</label>



                    <textarea
                        name="additionalNote"
                        value={noteText}
                        onChange={(e) => setNoteText(e.target.value)}
                        placeholder="Write here..."
                        className="w-full mt-2 px-4 py-3 border border-gray-300 shadow-sm rounded-xl bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-400 resize-none pr-12"
                        rows="6"
                    />
                    <button
                        type="button"
                        onClick={handleAddNote}
                        className="absolute bottom-4 right-2 bg-[#007cfb] text-white px-3 rounded-3xl hover:bg-blue-700 flex items-center gap-2 text-[15px] py-3"
                    >
                        + Add Note <IconWhiteFile />
                    </button>
                </div>


            </div>
        </div>
    );
};

export default ExtraNotes;