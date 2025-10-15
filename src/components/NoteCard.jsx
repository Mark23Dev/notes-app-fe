const NoteCard = () => {
  return (
    <div className="bg-gray-800 text-white rounded-lg shadow-md p-4 hover:shadow-lg transition-shadow duration-200 min-w-[250px] flex-1">
      <h2 className="text-lg font-bold mb-2">Note Title</h2>
      <p className="text-gray-400 text-sm">
        This is a brief preview of the note content...
      </p>
    </div>
  )
}

export default NoteCard
