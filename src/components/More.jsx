import Item from "./Item";

const More = () => {
  return (
    <div className="mt-6">
      <h2 className="text-gray-400 uppercase text-sm font-semibold mb-2">More</h2>
      <Item title="Templates" />
      <Item title="Trash" />
      <Item title="Settings" />
    </div>
  )
}

export default More;
