import { FaFileLines } from "react-icons/fa6";

const Item = ({ title }) => {
  return (
    <div className="flex items-center gap-4 py-2 px-2 rounded hover:bg-gray-700 cursor-pointer min-w-0">
      <FaFileLines className="text-gray-400" />
      <span className="truncate text-gray-200">{title}</span>
    </div>
  );
};

export default Item;
