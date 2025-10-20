import React from "react";

const EducationPage = () => {
    return (
        <div className="min-h-screen py-16 px-4 bg-gray-50">
            <div className="container mx-auto max-w-2xl">
                <h1 className="text-5xl font-extrabold text-gray-900 text-center mb-12 border-b-4 border-indigo-500 pb-2">
                    Education
                </h1>

                <div className="space-y-10">
                    <div className="p-8 bg-white border border-indigo-200 rounded-xl shadow-xl hover:shadow-indigo-300/50 transition duration-300 transform hover:-translate-y-1">
                        <h2 className="text-3xl font-bold text-indigo-700 text-center mb-2">Universitas Tarumanagara</h2>
                        <p className="text-gray-700 font-medium text-center mb-1">Jurusan Teknik Informatika</p>
                        <p className="text-gray-500 text-center text-sm">Jakarta Barat</p>
                    </div>

                    <div className="flex items-center justify-center relative my-6">
                        <hr className="w-full border-gray-300" />
                        <div className="absolute w-6 h-6 bg-indigo-500 rounded-full border-4 border-white shadow-md"></div>
                    </div>

                    <div className="p-4 bg-indigo-50 text-indigo-700 font-bold text-center text-2xl rounded-lg shadow-md">
                        2024 - Sekarang
                    </div>

                    <div className="p-8 bg-white border border-indigo-200 rounded-xl shadow-xl hover:shadow-indigo-300/50 transition duration-300 transform hover:-translate-y-1">
                        <h2 className="text-3xl font-bold text-indigo-700 text-center mb-2">SMA Santo Yosef</h2>
                        <p className="text-gray-700 font-medium text-center mb-1">Jurusan IPA</p>
                        <p className="text-gray-500 text-center text-sm">Pangkalpinang, Kepulauan Bangka Belitung</p>
                    </div>

                    <div className="flex items-center justify-center relative my-6">
                        <hr className="w-full border-gray-300" />
                        <div className="absolute w-6 h-6 bg-indigo-500 rounded-full border-4 border-white shadow-md"></div>
                    </div>
                    <div className="p-4 bg-indigo-50 text-indigo-700 font-bold text-center text-2xl rounded-lg shadow-md">
                        2021 - 2024
                    </div>
                    
                </div>
            </div>
        </div>
    );
};
export default EducationPage;