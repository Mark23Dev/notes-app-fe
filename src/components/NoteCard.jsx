const NoteCard = () => {
  return (
    <div className="note-card p-4 bg-gray-800 rounded shadow text-white mb-2">
      <h2 className="note-title text-lg font-bold mb-2">Note Title</h2>
      <p className="note-content text-gray-400">This is a brief preview of the note content...</p>
    </div>
  )
}

export default NoteCard