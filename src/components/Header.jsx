import React from 'react';
import Navbar from './Navbar'; // Import Navbar component
import About from './About'; // Import About component

const Header = () => {
  return (
    <>
      <div
        className="min-h-screen mb-4 bg-cover bg-center flex items-center w-full overflow-hidden"
        style={{ backgroundImage: "url('/header_img.png')" }}
        id="Header"
      >
        <Navbar />
        <div className="container mx-auto text-white text-center py-4 md:px-20 px-6 lg:px-32 flex flex-col gap-6 items-center">
          <h2 className="text-4xl sm:text-6xl md:text-[82px] inline-block max-w-3xl font-semibold pt-20">
            Explore homes that fit your dreams
          </h2>
          <div className="space-x-6 mt-16 text-lg md:text-xl font-medium">
            <a
              href="#Projects"
              className="border border-white px-8 py-3 rounded"
            >
              Projects
            </a>
            <a href="#Contact" className="bg-blue-500 px-8 py-3 rounded">
              Contact Us
            </a>
          </div>
        </div>
      </div>

      {/* About section appears right below the header */}
      <About />
    </>
  );
};

export default Header;
