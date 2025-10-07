import AddNote from "../components/AddNote"
import Folders from "../components/Folders"
import More from "../components/More"
import Recents from "../components/Recents"

const Sidebar = () => {
  return (
    <div className="side-bar flex flex-col w-64 h-full bg-gray-800 text-white p-4 flex-1 overflow-y-auto min-w-0 scrollbar-hide">
      <AddNote />
      <Recents />
      <Folders />
      <More />
    </div>
  )
}

export default Sidebar