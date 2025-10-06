import { use} from "react";
import { Link } from "react-router";
import ThemeControl from "./ThemeControl";
import { ShoppingCart } from "lucide-react";
import { CartContext } from "../Layouts/RootLayout";

const NavBar = () => {
  const contextaValue = use(CartContext);
  const cartValue = contextaValue.cart;
  console.log(cartValue);
  const {cart,setCart} = cartValue;
  console.log(cart);
    return (
    <header className="navbar p-0 m-0">
        <div className="navbar shadow-sm bg-[#15803D]">
  <div className="navbar-start">
    <div className="dropdown">
      <div tabIndex="0" role="button" className="btn btn-ghost hover:bg-[#15803D] lg:hidden">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-yellow-300" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
      </div>
      <ul
        tabIndex="0"
        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow ">
        <li>
            <Link to="/home">Home</Link>
          </li>
          <li>
            <Link to="/contact">Contact</Link>
            </li>
          <li>
            <Link to="/about">About</Link>
          </li>
          <li>
            <Link to="/news">News</Link>
          </li>
      </ul>
    </div>
    <a className="md:mx-9 ml-2 text-xl font-bold text-white">React Project</a>
  </div>
  <div className="navbar-center hidden lg:flex text-white">
    <ul className="gap-5 menu-horizontal px-1">
      <li>
            <Link to="/home">Home</Link>
          </li>
          <li>
            <Link to="/contact">Contact</Link>
            </li>
          <li>
            <Link to="/about">About</Link>
          </li>
           <li>
            <Link to="/news">News</Link>
          </li>
           <li>
            <Link to="/cart">
            <div className="relative">
              <ShoppingCart />
              {/* <p className="absolute -top-1 left-5 bg-amber-300 w-4 h-4 rounded-full items-center justify-center flex">{cart.length}</p> */}
            </div>
            </Link>
          </li>
    </ul>
  </div>
  <div className="navbar-end">
    <a className="btn" ><ThemeControl/></a>
  </div>
</div>
    </header>
  );
};

export default NavBar;

