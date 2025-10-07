import Item from "./ItemList"

const Folders = () => {
  return (
    <div className="w-64 h-full pt-3 flex-1 min-w-0">
      <h1 className="heading">Folders</h1>
      <Item />
      <Item />
      <Item />
    </div>
  )
}

export default Folders