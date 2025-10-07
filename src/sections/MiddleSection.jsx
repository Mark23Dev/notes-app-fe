import NoteCard from "../components/NoteCard"

const MiddleSection = () => {
  return (
    <div className="flex-1 p-4 bg-gray-700 overflow-y-auto w-full scrollbar-hide text-white">
      {/* Middle section content goes here */}
      <div className="heading-section sticky top-0 mt-0 bg-gray-700 py-2 z-10">
        <h1 className="category text-2xl font-bold mt-4 ">Personal</h1>
      </div>
      
      <div className="cards-section">
        <NoteCard />
        <NoteCard />
        <NoteCard />
        <NoteCard />
        <NoteCard />
        <NoteCard />
        <NoteCard />
      </div>
      
    </div>
  )
}

export default MiddleSection