import React, { useState } from "react";
import rightimage from "../assets/login.png";
import pattern from "../assets/frame.png";
import { Link, useNavigate } from "react-router-dom";
import { FcGoogle } from "react-icons/fc";
import { toast } from "react-hot-toast";
import { IoEye, IoEyeOff } from "react-icons/io5";

const Login = ({ setIsLoggedIn }) => {
  const [showPassword, setShowPassword] = useState(false);
  // const [showConfirmPassword, setShowconfirmPassword]=useState(false)

  const navigate = useNavigate();

  function submitHandler(event) {
    event.preventDefault();
    setIsLoggedIn(true);
    toast.success("Logged In ");
    navigate("/dashboard");
    console.log(formData);
  }

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  function changeHandler(event) {
    setFormData((prevData) => ({
      ...prevData,
      [event.target.name]: event.target.value,
    }));
  }

  return (
    <div className="min-h-screen w-11/12 max-w-[1160px] flex mx-auto justify-between item-center py-[12px] gap-12 mt-[40px]">
      <div className="flex flex-col max-w-[450px] w-11/12">
        <h2 className="text-richblack-5 font-semibold text-[1.875rem] leading-[2.375rem]">
          Welcome Back
        </h2>

        <p className="text-[1.125rem] leading[1.625rem] mt-4">
          <span className="text-richblack-100">
            Build skills for today, tomorrow, and beyond.
          </span>
          <br />
          <span className="text-blue-100 italic">
            Education to future-proof your career.
          </span>
        </p>

        <form onSubmit={submitHandler}>
          <label>
            <p className="text-[0.875rem] text-richblack-5 mb-1 mt-6  leading-[1.375rem]">
              Email Address<sup className="text-pink-200">*</sup>
            </p>

            <input
              onChange={changeHandler}
              type="email"
              name="email"
              value={formData.email}
              required
              placeholder="Enter email address"
              className="bg-richblack-800 rounded-[0.5rem] text-richblack-5 w-full p-[12px]"
            />
          </label>

          <label className="relative w-full">
            <p className="text-[0.875rem] text-richblack-5 mb-1 mt-4 leading-[1.375rem]">
              Password<sup className="text-pink-200">*</sup>
            </p>
            <input
              onChange={changeHandler}
              name="password"
              value={formData.password}
              type={showPassword ? "text" : "password"}
              required
              placeholder="Enter Password"
              className="bg-richblack-800 rounded-[0.5rem] text-richblack-5 w-full p-[12px] "
            />

            <span
              className=" absolute right-3 top-[90px] cursor-pointer"
              onClick={() => setShowPassword((prevData) => !prevData)}
            >
              {showPassword ? (
                <IoEye className=" text-[25px]" />
              ) : (
                <IoEyeOff className=" text-[25px]" />
              )}
            </span>
          </label>

          <Link to="#">
            <p className="text-xs mt-1 text-blue-100 max-w-max ml-auto mb-4">
              Forgot Password
            </p>
          </Link>

          <button className="bg-yellow-50 rounded-[8px] w-full font-medium text-richblack-900 px-[12px] py-[8px] mt-6">
            Sign In
          </button>
        </form>

        <div className="flex w-full items-center my-4 gap-x-2">
          <div className=" bg-richblack-700  h-[1px] w-full "></div>
          <p className="text-richblack-700 font-medium leading[1.375rem]">OR</p>
          <div className="bg-richblack-700 h-[1px] w-full"></div>
        </div>

        <button
          className="w-full flex justify-center items-center rounded-[8px] font-medium text-richblack-100
            border border-richblack-700 px-[12px] py-[8px] gap-x-2 mt-2 "
        >
          <FcGoogle />
          <p>Sign Up with Google</p>
        </button>
      </div>

      {/* Right section of form  */}

      <div className="relative w-11/12 max-w-[450px] lg:order-1">
        <img
          src={pattern}
          alt="Pattern"
          width={558}
          height={504}
          loading="lazy"
        />

        <img
          src={rightimage}
          alt="Students"
          width={558}
          height={490}
          loading="lazy"
          className="absolute -top-4 right-4"
        />
      </div>
    </div>
  );
};

export default Login;
