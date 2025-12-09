import React from 'react'

const Navbar = () => {
  return (
    <nav className="flex justify-between bg-teal-700 text-white py-3 fixed top-0 w-full">
        <div className="log">
            <span className="font-bold text-2xl mx-8">iTask</span>
        </div>
        <ul className="flex md:gap-10 md:mx-16 gap-4 mx-4">
            <li className='cursor-pointer hover:font-bold transition-all'>Home</li>
            <li className='cursor-pointer hover:font-bold transition-all'>Your Tasks</li>
        </ul>
    </nav>
  )
}

export default Navbar
