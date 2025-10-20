import React from "react";
import Link from "next/link";

const Header=()=> {
  return (
    <header>
        <nav className="relative py-4 px-8 bg-gradient-to-r from-blue-900 to-teal-800 text-white shadow-lg z-10">
            <div className="container mx-auto flex flex-col items-start relative z-20">
               <h1 className="text-4xl font-extrabold text-white cursor-pointer hover:text-gray-200 transition duration-300">Portfolio</h1>
                <ul className="flex space-x-8 text-lg font-medium">
                    <li><Link href="/"className="group relative hover:text-gray-200 transition duration-300">Home</Link></li>
                    <li><Link href="/education"className="group relative hover:text-gray-200 transition duration-300">Education</Link></li>
                    <li><Link href="/portofolio"className="group relative hover:text-gray-200 transition duration-300">Portofolio</Link></li>
                    <li><Link href="/contact"className="group relative hover:text-gray-200 transition duration-300">Contact</Link></li>
                </ul> 
            </div>
        </nav>
    </header>
    );
};
export default Header;
