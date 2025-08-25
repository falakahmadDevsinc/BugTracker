import { ThemeController } from "../ThemeController";
import { Link } from "react-router-dom";
import { Bug } from "lucide-react";

const Navbar = () => {
  return (
    <div className="navbar bg-base-100 shadow-sm border-b">
      {/* Left side */}
      <div className="navbar-start">
        {/* Mobile hamburger */}
        <div className="dropdown">
          <label tabIndex={0} className="btn btn-ghost lg:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </label>
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow bg-base-100 rounded-box w-52"
          >
            <li>
              <Link to="/about">About us</Link>
            </li>
            <li>
              <Link to="/contact">Contact us</Link>
            </li>

            <li className="mt-2">
              <ThemeController />
            </li>
          </ul>
        </div>

        {/* Logo */}
        <Link to="/" className="btn btn-ghost text-xl">
          <div className="inline-flex items-center justify-center w-8 h-8 bg-primary rounded-full">
            <Bug className="w-6 h-6 text-white" />
          </div>
          Bug Tracker
        </Link>
      </div>

      {/* Desktop menu */}
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1">
          <li>
            <Link to="/about">About us</Link>
          </li>
          <li>
            <Link to="/contact">Contact us</Link>
          </li>
        </ul>
      </div>

      {/* Right side */}
      <div className="navbar-end">
        <Link to="/login" className="btn btn-primary mr-2">
          Login / Register
        </Link>
        {/* Desktop theme button */}
        <div className="hidden lg:block ml-2 lg:dropdown-end">
          <ThemeController />
        </div>
      </div>
    </div>
  );
};

export default Navbar;
