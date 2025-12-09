import { Link, Outlet } from "react-router-dom"


function Products() {

  return (
    <>
    <div className="nav2">
        <Link to="/products/mens">Men's</Link>
        <Link to="/products/females">Female's</Link>
        <Link to="/products/kids">Kids</Link>
    </div>
    <Outlet/>
    </>
  )
}

export default Products