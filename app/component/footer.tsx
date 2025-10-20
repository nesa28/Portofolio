import React from "react";
import Link from "next/link";

const Footer=()=> {
    return(
        <footer>
            <div className="flex justify-center space-x-4 mb-4">
                <Link href="https://www.instagram.com/z.l.22?igsh=MXY1bzBkMW9qYzhydQ==&utm_source=ig_contact_invite"className="w-10 h-10 flex items-center justify-center rounded-full border border-gray-500 text-lg hover:border-blue-500 hover:text-blue-400 transition duration-300"><i className='bx bxl-instagram'></i></Link>
                <Link href="https://www.linkedin.com/in/vanesa-yolanda-090859333?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"className="w-10 h-10 flex items-center justify-center rounded-full border border-gray-500 text-lg hover:border-blue-500 hover:text-blue-400 transition duration-300"><i className='bx bxl-linkedin'></i></Link>
                <Link href="https://github.com/nesa28" className="w-10 h-10 flex items-center justify-center rounded-full border border-gray-500 text-lg hover:border-blue-500 hover:text-blue-400 transition duration-300"><i className='bx bxl-github'></i></Link>
            </div>
            <p className="flex justify-center space-x-4 mb-4">Copyright &copy; 2025 Vanesa</p>
        </footer>
    );
};
export default Footer;