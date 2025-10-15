import { BiChevronDown } from "react-icons/bi";
import { FaBold, FaItalic, FaUnderline, FaImage, FaLink, FaTable, FaCalendar, FaFolder } from "react-icons/fa";

const ContentSection = () => {
  return (
    <div className="flex-1 w-full h-full p-6 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white overflow-y-auto min-w-0">
      
      <h1 className="text-xl md:text-2xl font-bold mb-4">Reflection on the Month of June</h1>

      <div className="flex flex-wrap gap-4 mb-4 text-gray-500 dark:text-gray-400 border-b pb-2">
        <div className="flex items-center gap-2"><FaCalendar /> June 30, 2023</div>
        <div className="flex items-center gap-2"><FaFolder /> Personal</div>
      </div>

      <div className="flex flex-wrap md:hidden gap-2 mb-4 text-gray-500 dark:text-gray-400 border-b pb-2">
        <span>Paragraph <BiChevronDown /></span>
        <span>16 <BiChevronDown /></span>
        <FaBold />
        <FaItalic />
        <FaUnderline />
        <FaImage />
        <FaLink />
        <FaTable />
      </div>

      <div className="space-y-4 text-gray-700 dark:text-gray-300 leading-relaxed">
        <p>As June comes to a close, I find myself reflecting on the past month and the experiences...</p>
        <p>In addition to personal experiences, June has also been a month of professional growth...</p>
        <p>Overall, June has been a month of reflection, growth, and connection...</p>
      </div>
    </div>
  )
}

export default ContentSection;
