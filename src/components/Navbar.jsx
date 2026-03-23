import React from 'react';
import { FaCarAlt } from "react-icons/fa";
import { GrFormNext } from "react-icons/gr";
import { Link } from 'react-router-dom';

export const Navbar = () => {
    return (
        <nav className="bg-white shadow-md px-20 py-3 flex items-center justify-between">
            {/* Left: Logo + Search */}
            <div className="flex items-center space-x-6">
                <Link to="/" className="flex items-center text-3xl font-bold text-blue-600">
                    <FaCarAlt />
                    <span>TrIP</span>
                </Link>

                {/* Search */}
                <div className="flex items-center border rounded-full overflow-hidden">
                    <input
                        type="text"
                        placeholder="Search..."
                        className="px-3 py-2 outline-none w-80"
                    />
                    <button className="text-black px-3 py-1 flex items-center justify-center rounded-full text-2xl">
                        <GrFormNext className='hover:text-blue-600 transition cursor-pointer' />
                    </button>
                </div>
            </div>

            {/* Middle: Nav Links */}
            <div className="flex items-center space-x-6">
                <Link to="/" className="hover:text-blue-600 transition">Home</Link>
                <Link to="/contact" className="hover:text-blue-600 transition">Contact</Link>
                <Link to="/booked" className="hover:text-blue-600 transition">Booked</Link>
                <Link to="/about" className="hover:text-blue-600 transition">About</Link>
            </div>

            {/* Right: Login */}
            <div className="flex items-center">
                <button className="bg-blue-500 text-white px-5 py-2 rounded-full 
                       cursor-pointer hover:bg-blue-400 transition">
                    Login
                </button>
            </div>
        </nav>
    );
}