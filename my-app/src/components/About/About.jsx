import React from 'react'
// import { Link } from "react-router-dom"

const About = () => {
  return (
    <div className='flex w-96'>
      <nav className="bg-black text-white px-8 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">

          <h1 className="text-2xl font-bold text-green-400">
          LOGO
          </h1>

          <ul className="hidden md:flex gap-8 text-lg">
            <li className="hover:text-green-400 duration-300 cursor-pointer">
            {/* <Link to="/">Home</Link> */}
            Home
            </li>

            <li className="hover:text-green-400 duration-300 cursor-pointer">
              {/* <Link to="/about">About</Link> */}
              About
            </li>

            <li className="hover:text-green-400 duration-300 cursor-pointer">
              {/* <Link to="/services">Services</Link> */}
              Services
            </li>

            <li className="hover:text-green-400 duration-300 cursor-pointer">
              {/* <Link to="/contact">Contact</Link> */}
              Contact
            </li>
          </ul>

          <button className="bg-green-400 text-black px-5 py-2 rounded-lg hover:bg-green-300 duration-300">
            Login
          </button>

        </div>
      </nav>
    </div>
  )
}

export default About