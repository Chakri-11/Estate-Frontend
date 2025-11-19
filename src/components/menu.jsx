import React, { useState } from 'react';
import { GiHamburgerMenu } from 'react-icons/gi';
import { IoCloseOutline } from "react-icons/io5";

const Menu = () => {
  const [isMenuOpen, setMenuOpen] = useState(false);
  function toggleMenu() {
    setMenuOpen(!isMenuOpen);
  }
  
  return (
    <div className=''>
      <GiHamburgerMenu
        size={25}
        className='block sm:hidden cursor-pointer z-20'
        onClick={toggleMenu}
      />
      {isMenuOpen && (
        <div className="bg-gray-800/60 fixed inset-0 z-10" onClick={toggleMenu}></div>
      )}
      <div
        className={`fixed top-0 right-0 h-screen w-[50%] bg-e text-black transform ${
          isMenuOpen ? 'translate-x-0' : 'translate-x-full'
        } transition-transform duration-200 z-30`}
      >
        <div className="flex justify-end py-[2.4rem] px-[1.15rem]">
          <IoCloseOutline
            size={30}
            className='cursor-pointer'
            onClick={toggleMenu}
          />
        </div>
        <div className="flex flex-col items-center space-y-6 mt-10">
          <a href="/" className="text-lg">Home</a>
          <a href="/" className="text-lg">About</a>
          <a href="/" className="text-lg">Contact</a>
          <a href="/" className="text-lg">Agent</a>
          <a href="/" className="text-lg">Signup</a>
          <a href="/" className="text-lg">Signin</a>
        </div>
      </div>
    </div>
  );
};

export default Menu;
