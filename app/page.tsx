import React from 'react';
import Image from 'next/image';

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50 -mt-16 -mb-35">

      <section id="about" className="py-20 md:py-32">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <div className="flex flex-col md:flex-row items-center gap-10">
            
            <div className="flex-shrink-0 w-48 h-48 md:w-64 md:h-64 rounded-full overflow-hidden shadow-2xl ring-4 ring-indigo-500/50">
              <div className="w-full h-full bg-gray-300 flex items-center justify-center">
                <Image
                  src="/profil.jpeg"
                  alt="Foto Profil"
                  width={256}
                  height={256}
                  className="object-cover w-full h-full"
                />
              </div>
            </div>

            <div>
              <h2 className="text-4xl md:text-5xl font-extrabold text-gray-800 mb-4">
                Halo, Saya <span className="text-indigo-600">Vanesa Yolanda</span>
              </h2>
              <p className="text-xl text-gray-600 mb-6">
                Seorang <span className="font-semibold">Pengembang Web Junior</span> yang bersemangat dalam membangun antarmuka pengguna yang responsif dan modern.
              </p>
              
              <div className="flex space-x-8 text-lg font-medium">
                <a href="#" className="w-20 h-10 flex items-center justify-center border border-gray-500 text-lg hover:border-blue-500 hover:text-blue-400 transition duration-300 rounded-xl">My CV</a>
                <a href="#" className="w-20 h-10 flex items-center justify-center border border-gray-500 text-lg hover:border-blue-500 hover:text-blue-400 transition duration-300 rounded-xl">Hire Me</a>
                <a href="#" className="w-30 h-10 flex items-center justify-center border border-gray-500 text-lg hover:border-blue-500 hover:text-blue-400 transition duration-300 rounded-xl">Contact Me</a>
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  )
}