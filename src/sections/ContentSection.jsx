import { BiChevronDown } from "react-icons/bi"
import { FaBold, FaCalendar, FaFolder, FaImage, FaItalic, FaLink, FaPaperclip, FaTable, FaUnderline } from "react-icons/fa"

const ContentSection = () => {
  return (
    <div className="flex-2 p-6 bg-gray-800 text-white min-w-0 overflow-y-auto scrollbar-hide">

      {/* Date Section */}
      <h1 className="content-heading mb-4">Reflection on the Month of June</h1>
      <div className="date flex items-center gap-4 text-gray-400 mb-2 border-b">
        <FaCalendar className="calendar-icon mb-2" />
        <span className="date-text mb-2">June 30, 2023</span>
      </div>

      {/* Folder Section */}
      <div className="date flex items-center gap-4 text-gray-400 mb-2 border-b">
        <FaFolder className="calendar-icon mb-2" />
        <span className="date-text mb-2">Personal</span>
      </div>

      {/* Edit Section */}
        <div className="date flex items-center gap-4 text-gray-400 mb-2 border-b">
          <span className="date-text mb-2">Paragraph</span>
          <BiChevronDown className="chevron-icon" />
          <span>16</span>
          <BiChevronDown />
          <FaBold className="bold-icon" />
          <FaItalic className="italic-icon" />
          <FaUnderline className="underline-icon" />
          <FaImage className="image-icon" />
          <FaLink className="link-icon" />
          <FaTable className="table-icon" />
        </div>

        {/* Content Section */}
        <p className="content-text text-gray-300 leading-relaxed">
          As June comes to a close, I find myself reflecting on the past month and the experiences that have shaped it. This month has been a whirlwind of emotions, challenges, and growth. I've had the opportunity to connect with old friends, make new ones, and explore new places. One of the highlights of my month was a weekend getaway to the mountains, where I was able to disconnect from the hustle and bustle of daily life and reconnect with nature. The fresh air, stunning views, and peaceful surroundings provided the perfect backdrop for introspection and relaxation.
        </p>
        <p className="content-text text-gray-300 leading-relaxed">
          In addition to personal experiences, June has also been a month of professional growth. I've taken on new projects at work that have pushed me out of my comfort zone and allowed me to develop new skills. While there have been moments of stress and uncertainty, I've learned to embrace these challenges as opportunities for growth. I've also made a conscious effort to prioritize self-care and mental health, recognizing the importance of maintaining a healthy work-life balance.
        </p>
        <p className="content-text text-gray-300 leading-relaxed">
          Overall, June has been a month of reflection, growth, and connection. As I look ahead to the coming months, I'm excited to continue building on the experiences and lessons learned in June. I'm grateful for the opportunities I've had and the people who have been a part of my journey. Here's to a new month filled with new adventures and continued growth.
        </p>

    </div>
  )
}

export default ContentSection