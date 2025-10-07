import ContentSection from "./sections/ContentSection"
import MiddleSection from "./sections/MiddleSection"
import Sidebar from "./sections/Sidebar"


const App = () => {

  return (
    <div className="app flex h-screen w-screen ">
      <Sidebar />
      <MiddleSection />
      <ContentSection />
    </div>
  )
}

export default App
