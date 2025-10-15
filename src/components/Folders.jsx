import Item from "./Item";

const Folders = () => {
  return (
    <div className="mt-4">
      <h2 className="text-gray-400 uppercase text-sm font-semibold mb-2">Folders</h2>
      <Item title="Personal" />
      <Item title="Work" />
      <Item title="Archive" />
    </div>
  )
}

export default Folders;
