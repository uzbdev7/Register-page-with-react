
import google from '../assets/google.png'
import facebook from '../assets/facebook.png'
import { Link } from 'react-router-dom' 
import logo from '../assets/logo.png'
import illustration from '../assets/illustration.png'

export default function Register(){
    return (
    <div className="w-[1200px] h-[800px] border-2 m-auto flex justify-between relative bg-[#3200C3]">
       <img className='w-[450px] h-[400px] absolute top-80 left-30' src={illustration} alt="" />
          <div className="w-[35%] h-[100%] flex flex-col text-center gap-[60px]  p-[20px]">
              <img className='w-[30px] h-[35px]' src={logo} alt="Logo" />
              <h2 className='text-5xl font-bold text-white'>Stay on top of time tracking</h2>
          </div>

    <div className="w-[60%] h-[100%] border rounded-tl-[45px] rounded-bl-[45px] bg-white flex items-center">

      <div className="w-[480px] h-[500px] border-gray-300 m-auto flex flex-col justify-between bg-white">
  
          {/* Title */}
          <h2 className="text-2xl font-semibold text-gray-900 mb-[10px]">
            Create Account
          </h2>

          {/* Form */}
          <form className="flex flex-col gap-5">
            
            {/* First and Last Name */}
            <div className="flex gap-3">
              <div className="flex-1">
                <label className="text-sm text-gray-600">First Name</label>
                <input
                  type="text"
                  className="w-full h-10 mt-1 border border-gray-300 rounded-md px-3 focus:outline-none focus:ring-1 focus:ring-black"
                />
              </div>

              <div className="flex-1">
                <label className="text-sm text-gray-600">Last Name</label>
                <input
                  type="text"
                  className="w-full h-10 mt-1 border border-gray-300 rounded-md px-3 focus:outline-none focus:ring-1 focus:ring-black"
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="text-sm text-gray-600">Email</label>
              <input
                type="email"
                className="w-full h-10 mt-1 border border-gray-300 rounded-md px-3 focus:outline-none focus:ring-1 focus:ring-black"
              />
            </div>

            {/* Password */}
            <div>
              <label className="text-sm text-gray-600">Password</label>
              <input
                type="password"
                className="w-full h-10 mt-1 border border-gray-300 rounded-md px-3 focus:outline-none focus:ring-1 focus:ring-black"
              />
            </div>

            {/* Create Account Button */}
            <button className="w-full h-11 mt-2 bg-black text-white rounded-md font-medium hover:bg-gray-900 transition">
              Create Account
            </button>
          </form>

          {/* Login */}
          <p className="text-sm text-gray-600 text-center">
            Already have an account?
            <Link className="text-blue-600 cursor-pointer ml-1 hover:underline"  to={'/login'}> Login </Link>
          </p>

          {/* Line */}
          <div className="flex items-center gap-3">
            <span className="flex-1 h-px bg-gray-300"></span>
            <span className="text-sm text-gray-500">or</span>
            <span className="flex-1 h-px bg-gray-300"></span>
          </div>

          {/* Google Facebook */}
          <div className="flex gap-3">
            <button className="cursor-pointer flex-1 h-11 border border-gray-300 rounded-md flex items-center justify-center gap-2 hover:bg-gray-100 transition">
              <img src={google} alt="google" />
              <span className="text-sm font-medium">Sign up with Google</span>
            </button>

            <button className=" cursor-pointer flex-1 h-11 border border-gray-300 rounded-md flex items-center justify-center gap-2 hover:bg-gray-100 transition">
              <img src={facebook} alt="facebook" />
              <span className="text-sm font-medium">Sign up with Facebook</span>
            </button>
          </div>

        </div>
      </div>
    </div>

    )
}