import { useEffect } from "react";
import AddNote from "../components/AddNote";
import Folders from "../components/Folders";
import More from "../components/More";

const Sidebar = ({ isOpen }) => {
  useEffect()

  return (
    <div
      className={`
        bg-gray-900 text-white w-full md:w-64 h-full flex-1 flex flex-col p-4
        overflow-y-auto min-w-0 scrollbar-thin scrollbar-thumb-gray-700 scrollbar-track-gray-900
        fixed md:relative top-0 left-0 z-20
        transform transition-transform duration-300
        ${isOpen ? "translate-x-0" : "-translate-x-full"} md:translate-x-0
      `}
    >
      <AddNote />
      <Folders />
      <More />
    </div>
  );
};

export default Sidebar;
