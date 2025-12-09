import { Routes, Route } from "react-router-dom";
import Footer from "./assets/Components/Footer";
import Navbar from "./assets/Components/Navbar";
import Home from "./assets/Components/Pages/Home";
import Contact from "./assets/Components/Pages/Contact";
import About from "./assets/Components/Pages/About";
import Products from "./assets/Components/Pages/Products";
import Men from "./assets/Components/Pages/Men";
import Kid from "./assets/Components/Pages/Kid";
import Female from "./assets/Components/Pages/Female";
import Courses from "./assets/Components/Pages/Courses";
import CoursesDetails from "./assets/Components/Pages/CoursesDetails";
import NotFound from "./assets/Components/Pages/NotFound";


function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/contact" element={<Contact/>} />
        <Route path="/about" element={<About/>} />
        <Route path="/products" element={<Products/>}>
          <Route path="mens" element={<Men/>}/>
          <Route path="females" element={<Female/>}/>
          <Route path="kids" element={<Kid/>}/>
        </Route>
        <Route path="/courses" element={<Courses/>}/>
        <Route path="/courses/:id" element={<CoursesDetails/>}/>
        <Route path="*" element={<NotFound/>}/>
      </Routes>
      <Footer />
    </>
  );
}

export default App;
