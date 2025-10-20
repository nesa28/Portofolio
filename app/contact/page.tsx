"use client";
import React from "react";

const ContactPage =() =>{
    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        alert("Pesan terkirim!");
    };
  return (
        <div className="min-h-screen py-10 px-4 bg-gray-50 container mx-auto max-w-2xl bg-white p-8 rounded-xl shadow-2xl my-11">
            <h1 className="text-4xl font-extrabold text-gray-800 text-center mb-12 border-b-4 border-indigo-500 pb-2">Contact Me</h1>
            <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                    <div>
                        <input type="text" name="name" id="name" placeholder="Your Name" className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition duration-200"/>
                        <input type="email" name="email" id="email" placeholder="Your Email" className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition duration-200 my-6"/>
                    </div>
                    <div>
                        <input type="number" name="number" id="number" placeholder="Your Number" className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition duration-200"/>
                    </div>
                </div>
                <div>
                    <textarea name="message" id="message" placeholder="Your Message" className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition duration-200"></textarea>
                    <input type="submit" value="Send Message"className="px-8 py-3 bg-indigo-500 text-white font-semibold rounded-lg shadow-lg hover:bg-indigo-700 transition duration-300 cursor-pointer transform hover:scale-105"/>
                </div>
            </form>
        </div>
    );
};

export default ContactPage;