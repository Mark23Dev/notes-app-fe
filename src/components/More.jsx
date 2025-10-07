import Item from "./ItemList"

const More = () => {
  return (
    <div className="w-64 h-full pt-3 flex-1 min-w-0">
      <h1 className="heading">More</h1>
      <Item />
      <Item />
      <Item />
    </div>
  )
}

export default More