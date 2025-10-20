import React from 'react';


const PortofolioPage = () => {
    return (
        <div className="min-h-screen py-16 px-4 bg-gray-50">
            <div className="container mx-auto max-w-5xl"> 
                <h1 className="text-5xl font-extrabold text-gray-900 text-center mb-12 border-b-4 border-indigo-500 pb-2">
                    Portofolio
                </h1>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-10"> 
                    
                    <div className="p-6 bg-white border border-indigo-200 rounded-xl shadow-xl hover:shadow-indigo-300/50 transition duration-300 transform hover:-translate-y-1">
                        <h2 className="text-2xl font-bold text-indigo-700 mb-2">E-Commerce Website</h2>
                        <p className="text-gray-700 text-sm mb-4">Situs toko online yang modern dan responsif, dibangun menggunakan React. Proyek ini menampilkan fitur keranjang belanja, manajemen produk, dan antarmuka yang intuitif. Menunjukkan keahlian saya dalam membangun aplikasi web yang kompleks dan interaktif.</p>
                    </div>

                    <div className="p-6 bg-white border border-indigo-200 rounded-xl shadow-xl hover:shadow-indigo-300/50 transition duration-300 transform hover:-translate-y-1">
                        <h2 className="text-2xl font-bold text-indigo-700 mb-2">Personal Blog</h2>
                        <p className="text-gray-700 text-sm mb-4">Sebuah platform blog yang bersih dan minimalis, dirancang dengan fokus pada kecepatan dan kemudahan membaca. Dibangun dengan HTML5, CSS3, dan JavaScript murni. Menunjukkan kemampuan saya dalam membuat website yang SEO-friendly dan user-centric.</p>
                    </div>

                    <div className="p-6 bg-white border border-indigo-200 rounded-xl shadow-xl hover:shadow-indigo-300/50 transition duration-300 transform hover:-translate-y-1">
                        <h2 className="text-2xl font-bold text-indigo-700 mb-2">Aplikasi To-Do List</h2>
                        <p className="text-gray-700 text-sm mb-4">Sebuah aplikasi web interaktif untuk mengelola daftar tugas. Saya membangunnya dengan fokus pada desain yang minimalis dan fungsionalitas yang kuat, memungkinkan pengguna untuk menambah, mengedit, dan menandai tugas sebagai selesai. Proyek ini menunjukkan kemampuan saya dalam membangun aplikasi web yang dinamis dan berorientasi pada pengguna.</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PortofolioPage;