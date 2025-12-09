
import { Routes,Route } from "react-router-dom"
import Home from "./assets/Pages/Home"
import Contact from "./assets/Pages/Contact"
import About from "./assets/Pages/About"
import Navbar from "./assets/Components/Navbar"
function App() {

  return (
    <>
    <Navbar/>
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/contact" element={<Contact/>}/>
        <Route path="/about" element={<About/>}/>
      </Routes>
    </>
  )
}

export default App
