import { Link } from "react-router-dom";

function Navbar() {
  return (
    <>
      <div className="navbar">
        <h2>Navbar</h2>
        <div>
          <Link to="/">Home</Link>
          <Link to="/contact">Contact</Link>
          <Link to="/products">Products</Link>
          <Link to="/courses">Courses</Link>
          <Link to="/about">About</Link>
        </div>
      </div>
    </>
  );
}

export default Navbar;
