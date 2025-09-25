import React, { useState } from "react";
import pattern from "../assets/frame.png";
import rightimagesignup from "../assets/signup.png";
import { FcGoogle } from "react-icons/fc";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { IoEye, IoEyeOff } from "react-icons/io5";

const Signup = ({ setIsLoggedIn }) => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowconfirmPassword] = useState(false);

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    password: "",
    confirmPassword: "",
    email: "",
  });

  function submitHandler(event) {
    event.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      toast.error("Password Not Matched");
      return;
    }
    toast.success("Account Created");
    setIsLoggedIn(true);
    navigate("/dashboard");
    console.log(formData);
  }

  function changeHandler(event) {
    setFormData((prevData) => ({
      ...prevData,
      [event.target.name]: event.target.value,
    }));
  }

  return (
    <div className=" h-screen w-11/12 max-w-[1160px] flex mt-[50px] mx-auto justify-between  text-red-600">
      {/* left section */}
      <div className="flex flex-col w-11/12 max-w-[450px] ">
        <h2 className="text-richblack-5 font-semibold text-[1.875rem] leading-[2.375rem]">
          Join the millions learning to code with StudyNotion for free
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
          {/* first name and lastName */}
          <div className="flex flex-col md:flex-row gap-4 mt-[20px]">
            <label className="w-full">
              <p className="text-[0.875rem] text-richblack-5 mb-1 leading-[1.375rem]">
                First Name<sup className="text-pink-200">*</sup>
              </p>
              <input
                required
                type="text"
                name="firstName"
                value={formData.firstName}
                onChange={changeHandler}
                placeholder="Enter First Name"
                className="bg-richblack-800 rounded-[0.5rem] text-richblack-5 w-full p-[12px] "
              />
            </label>

            <label className="w-full">
              <p className="text-[0.875rem] text-richblack-5 mb-1 leading-[1.375rem]">
                Last Name<sup className="text-pink-200">*</sup>
              </p>
              <input
                required
                type="text"
                name="lastName"
                value={formData.lastName}
                onChange={changeHandler}
                placeholder="Enter Last Name"
                className="bg-richblack-800 rounded-[0.5rem] text-richblack-5 w-full p-[12px]"
              />
            </label>
          </div>
          {/* email Add */}
          <div className="mt-[20px]">
            <label className="w-full mt-[20px]">
              <p className="text-[0.875rem] text-richblack-5 mb-1 leading-[1.375rem]">
                Email Address<sup className="text-pink-200">*</sup>
              </p>
              <input
                required
                type="email"
                name="email"
                value={formData.email}
                placeholder="Enter Email Address "
                onChange={changeHandler}
                className="bg-richblack-800 rounded-[0.5rem] text-richblack-5 w-full p-[12px]"
              />
            </label>
          </div>

          {/* createPassword and Confirm Password */}
          <div className="w-full flex flex-col md:flex-row gap-4 mt-[20px] ">
            <label className="w-full relative">
              <p className="text-[0.875rem] text-richblack-5 mb-1 leading-[1.375rem]">
                Create Password<sup className="text-pink-200">*</sup>
              </p>
              <input
                required
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="Enter Password"
                value={formData.password}
                onChange={changeHandler}
                className="bg-richblack-800 rounded-[0.5rem] text-richblack-5 w-full p-[12px]"
              />
              <span
                className=" absolute right-3 top-[38px] cursor-pointer"
                onClick={() => setShowPassword((prevData) => !prevData)}
              >
                {showPassword ? (
                  <IoEye className=" text-[25px]" />
                ) : (
                  <IoEyeOff className=" text-[25px]" />
                )}
              </span>
            </label>

            <label className="w-full relative">
              <p className="text-[0.875rem] text-richblack-5 mb-1 leading-[1.375rem]">
                Confirm Password<sup className="text-pink-200">*</sup>
              </p>
              <input
                required
                type={showConfirmPassword ? "text" : "password"}
                name="confirmPassword"
                onChange={changeHandler}
                placeholder="Confirm Password"
                value={formData.confirmPassword}
                className="bg-richblack-800 rounded-[0.5rem] text-richblack-5 w-full p-[12px]"
              />
              <span
                className=" absolute right-3 top-[38px] cursor-pointer"
                onClick={() => setShowconfirmPassword((prevData) => !prevData)}
              >
                {showConfirmPassword ? (
                  <IoEye className=" text-[25px]" />
                ) : (
                  <IoEyeOff className=" text-[25px]" />
                )}
              </span>
            </label>
          </div>
          <button className=" w-full bg-yellow-50 rounded-[8px] font-medium text-richblack-900 px-[12px] py-[8px] mt-6">
            Create Account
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

      {/* right seection for images  */}
      <div className="relative w-11/12 max-w-[450px] lg:order-1">
        <img
          src={pattern}
          alt="Pattern"
          width={558}
          height={504}
          loading="lazy"
        />
        <img
          src={rightimagesignup}
          alt="Students"
          width={558}
          height={490}
          loading="lazy"
          className="absolute -top-4 right-4"
        />{" "}
      </div>
    </div>
  );
};

export default Signup;
