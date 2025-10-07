import { FaRing } from "react-icons/fa"
import { FaFileLines } from "react-icons/fa6"

const Item = () => {
  return (
      <div className="list flex gap-6 my-2 items-center justify-between min-w-0">
        <FaFileLines className="icon" />
        <span className="item">Reflection on the Month of June</span>
      </div>
  )
}

export default Item
