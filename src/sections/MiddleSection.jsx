import NoteCard from "../components/NoteCard";

const MiddleSection = () => {
  return (
    <div className="flex-1 h-full bg-gray-100 dark:bg-gray-700 p-4 overflow-y-auto min-w-0">
      <div className="sticky top-0 bg-gray-100 dark:bg-gray-700 z-10 py-2">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">
          Personal Notes
        </h1>
      </div>

      <div className="mt-4 flex flex-col gap-4 auto-rows-max">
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

export default MiddleSection;
