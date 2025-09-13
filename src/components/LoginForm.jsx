import React, { useState } from "react";
import { GoogleLogin, googleLogout } from "@react-oauth/google";
import { useNavigate } from "react-router-dom";
const LoginForm = ({ isOpen, onClose, exampleFunc }) => {
  const [childData, setChildData]= useState("");
  if (!isOpen) return null;
  // const handleLogout = ()=>{
  //   googleLogout();
  // }
  console.log("isLogin",childData);
  
  return (
    <div className="fixed inset-70 bg-black/40 flex items-center justify-center z-50 ">
      {/* Modal container */}
      <div className='bg-gradient-to-br from-white via-indigo-50 to-white w-full max-w-4xl mx-4 rounded-2xl shadow-2xl p-8 relative overflow-hidden bg-[url("src/assets/loginBg.jpg")] bg-no-repeat bg-cover bg-center'>
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-1 right-4 text-gray-400 hover:text-gray-600 text-2xl"
        >
          x
        </button>

        <div className="flex h-[500px] w-full">
          <div className="w-full flex flex-col items-center justify-center">
            <form className="md:w-96 w-80 flex flex-col items-center justify-center">
              <h2 className="text-4xl text-gray-800 font-bold">Sign in</h2>
              <p className="text-sm text-gray-500 mt-3">
                Welcome back! Please sign in to continue
              </p>
              <GoogleLogin
                // OnChange={(e)=>{
                //   setChildData(e)
                // }}
                onSuccess={(cred) => {
                  console.log(cred);
                  // navigate('/');
                 
                }
                }
                onError={() => {
                  console.log("login failed");
                }
                
              }
              />
              {/* <div className="flex items-center gap-4 w-full my-5">
                <div className="w-full h-px bg-gray-300"></div>
                <p className="w-full text-nowrap text-sm text-gray-500">
                  or sign in with email
                </p>
                <div className="w-full h-px bg-gray-300"></div>
              </div>

              <div className="flex items-center w-full bg-white border border-gray-300 h-12 rounded-full overflow-hidden pl-6 gap-2 shadow-sm">
                <svg
                  width="16"
                  height="11"
                  viewBox="0 0 16 11"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M0 .55.571 0H15.43l.57.55v9.9l-.571.55H.57L0 10.45zm1.143 1.138V9.9h13.714V1.69l-6.503 4.8h-.697zM13.749 1.1H2.25L8 5.356z"
                    fill="#6B7280"
                  />
                </svg>
                <input
                  type="email"
                  placeholder="Email"
                  className="bg-transparent text-gray-700 placeholder-gray-400 outline-none text-sm w-full h-full"
                  required
                />
              </div> */}
{/* 
              <div className="flex items-center mt-6 w-full bg-white border border-gray-300 h-12 rounded-full overflow-hidden pl-6 gap-2 shadow-sm">
                <svg
                  width="13"
                  height="17"
                  viewBox="0 0 13 17"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M13 8.5c0-.938-.729-1.7-1.625-1.7h-.812V4.25C10.563 1.907 8.74 0 6.5 0S2.438 1.907 2.438 4.25V6.8h-.813C.729 6.8 0 7.562 0 8.5v6.8c0 .938.729 1.7 1.625 1.7h9.75c.896 0 1.625-.762 1.625-1.7zM4.063 4.25c0-1.406 1.093-2.55 2.437-2.55s2.438 1.144 2.438 2.55V6.8H4.061z"
                    fill="#6B7280"
                  />
                </svg>
                <input
                  type="password"
                  placeholder="Password"
                  className="bg-transparent text-gray-700 placeholder-gray-400 outline-none text-sm w-full h-full"
                  required
                />
              </div> */}

              {/* <div className="w-full flex items-center justify-between mt-8 text-gray-500">
                <div className="flex items-center gap-2">
                  <input className="h-4 w-4" type="checkbox" id="checkbox" />
                  <label className="text-sm" htmlFor="checkbox">
                    Remember me
                  </label>
                </div>
                <a className="text-sm underline hover:text-indigo-500" href="#">
                  Forgot password?
                </a>
              </div> */}
{/* 
              <button
                type="submit"
                className="mt-8 w-full h-11 rounded-full text-white bg-indigo-500 hover:bg-indigo-600 transition-all shadow-md"
              >
                Login
              </button>
              <button
                // onClick={()=>handleLogout()}
                type="submit"
                className="mt-8 w-full h-11 rounded-full text-white bg-indigo-500 hover:bg-indigo-600 transition-all shadow-md"
              >
                Logout
              </button> */}
              <p className="text-gray-500 text-sm mt-4">
                Don’t have an account?{" "}
                <a className="text-indigo-400 hover:underline" href="#">
                  Sign up
                </a>
              </p>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginForm;
