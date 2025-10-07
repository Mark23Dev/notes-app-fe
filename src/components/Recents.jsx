import { FaFile, FaRing } from "react-icons/fa"
import Item from "./ItemList"

const Recents = () => {
  return (
    <div className="w-64 h-full pt-3 flex-1 text-gray-300 min-w-0">
      <h1 className="heading">Recents</h1>
      <Item />
      <Item />
      <Item />
      
    </div>
  )
}

export default Recents
