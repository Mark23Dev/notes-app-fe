import { FaSearch } from "react-icons/fa";

const AddNote = () => {
  return (
    <div className="flex flex-col sticky top-0 bg-gray-900 z-10 p-4 border-b">
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-xl font-bold text-white">NotesApp</h1>
        <FaSearch className="text-gray-400 cursor-pointer" />
      </div>
      <button className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded w-full">
        Add Note
      </button>
    </div>
  );
};

export default AddNote;
