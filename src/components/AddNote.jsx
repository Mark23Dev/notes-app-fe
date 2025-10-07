import { FaSearch } from "react-icons/fa"

const AddNote = () => {
  return (
    <div className="flex flex-col p-4 border-b sticky top-0 bg-gray-800 z-10">
      <div className="top flex items-center justify-between gap-4 mb-4">
        <h1 className="">NotesApp</h1>
        {/* <input type="text" className="search" /> */}
        <FaSearch className="search-icon" />
      </div>
      <button className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
        Add Note
      </button>
    </div>
  )
}

export default AddNote