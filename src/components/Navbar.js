import React from "react";
import logo from "../assets/Logo.svg";
import { Link } from "react-router-dom";
import { toast } from "react-hot-toast";

const Navbar = ({ isLoggedIn, setIsLoggedIn }) => {
  //  props can be also used to manage to transfer from one to another
  // let isLoggedIn=props.isLoggedIn
  //  let setIsLoggedIn=props.setIsLoggedIn

  function loginHandler() {
    setIsLoggedIn(false);
    toast.error("Logged Out");
  }

  return (
    <div className="flex bg-richblack-900 rounded-md  items-center h-[60px] justify-between  w-11/12  max-w-[1160px] mx-auto ">
      <div>
        <Link to="/">
          <img src={logo} height={160} width={160} />
        </Link>
      </div>

      {/* Navbar anchor tag section */}

      <div>
        <ul className="flex text-richblack-100 gap-x-6  font-sans  ">
          <li className=" hover:text-yellow-300">
            <Link to="/ "> Home</Link>
          </li>

          <li className=" hover:text-yellow-300">
            <Link to="/ ">About</Link>
          </li>

          <li className=" hover:text-yellow-300">
            <Link to="/ "> Contact</Link>
          </li>
        </ul>
      </div>

      {/* Login signup logout dashboard button  */}

      <div className="">
        {!isLoggedIn && (
          <Link to="/login">
            <button className=" text-richblack-100 rounded-[8px] border border-richblack-700  px-3 py-[8px] mx-4 transition duration-200 ease-in  bg-richblack-800 hover:text-green-500 ">
              Log in
            </button>
          </Link>
        )}
        {!isLoggedIn && (
          <Link to="/signup">
            <button className=" text-richblack-100 rounded-[8px] border border-richblack-700  px-3 py-[8px]  transition duration-200 ease-in bg-richblack-800 hover:text-yellow-300">
              Sign up
            </button>
          </Link>
        )}
        {isLoggedIn && (
          <Link to="/">
            <button
              onClick={loginHandler}
              className=" text-richblack-100 rounded-[8px] border border-richblack-700  px-3 py-[8px] mx-4 transition duration-200 ease-in  bg-richblack-800 hover:text-green-500 "
            >
              Log out
            </button>
          </Link>
        )}
        {isLoggedIn && (
          <Link to="/dashboard">
            <button className=" text-richblack-100 rounded-[8px] border border-richblack-700  px-3 py-[8px]  transition duration-200 ease-in bg-richblack-800 hover:text-green-500">
              Dashboard
            </button>
          </Link>
        )}
      </div>
    </div>
  );
};

export default Navbar;
