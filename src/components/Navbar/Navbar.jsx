import React, { useState, useEffect } from "react";
import { FaHeart } from "react-icons/fa";
import { RiShoppingBag4Fill } from "react-icons/ri";
import { IoSearch } from "react-icons/io5";
import { IoMdMenu } from "react-icons/io";
import { MdClose } from "react-icons/md";

const Navbar = () => {
  const [showMenu, setShowMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const toggleMenu = () => {
    setShowMenu(!showMenu);
  };

  // Scroll event for background color change
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-orange-100 shadow-lg" : "bg-white shadow-md"
      }`}
    >
      <div className="max-w-[1400px] mx-auto h-[14vh] flex items-center justify-between px-4">
        {/* Logo */}
        <a className="font-semibold text-3xl hover:text-orange-500 transition-colors" href="#">
          Gr<span className="text-orange-500 uppercase">o</span>ciery
        </a>

        {/* Desktop Menu */}
        <nav>
          <ul className="md:flex gap-4 hidden">
            {["Home", "About", "Process", "Contact Us"].map((item, index) => (
              <li key={index}>
                <a
                  className="font-semibold tracking-wider hover:text-orange-500 transition-colors"
                  href="#"
                >
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Desktop Search */}
        <div className="md:flex items-center border-2 border-orange-500 rounded-full p-1 hidden">
          <input
            type="text"
            placeholder="Search..."
            className="flex-1 h-[5vh] focus:outline-none px-3"
          />
          <button className="bg-gradient-to-b from-orange-400 to-orange-500 text-white w-10 h-10 flex items-center justify-center rounded-full text-xl">
            <IoSearch />
          </button>
        </div>

        {/* Icons + Mobile Toggle */}
        <div className="flex gap-3 items-center">
          <a href="#" className="text-zinc-800 text-2xl hover:text-orange-500 transition-colors">
            <FaHeart />
          </a>
          <a href="#" className="text-zinc-800 text-2xl hover:text-orange-500 transition-colors">
            <RiShoppingBag4Fill />
          </a>
          <div className="md:hidden text-2xl text-zinc-800 cursor-pointer" onClick={toggleMenu}>
            {showMenu ? <MdClose /> : <IoMdMenu />}
          </div>
        </div>

        {/* Mobile Menu */}
        <ul
          className={`w-full flex gap-4 md:hidden absolute flex-col bg-orange-500/15 items-center backdrop-blur-xl rounded p-3s shadow-xl ${
            showMenu ? "left-0" : "-left-full"
          } top-20 transition-all duration-500`}
        >
          {["Home", "About", "Process", "Contact Us"].map((item, index) => (
            <li key={index}>
              <a
                className="font-semibold tracking-wider hover:text-orange-500 transition-colors"
                href="#"
              >
                {item}
              </a>
            </li>
          ))}
          {/* Mobile Search */}
          <li className="flex items-center border-2 border-orange-600 rounded-full p-1 md:hidden">
            <input
              type="text"
              placeholder="Search..."
              className="flex-1 h-[5vh] focus:outline-none px-3"
            />
            <button className="bg-gradient-to-b from-orange-400 to-orange-500 text-white w-10 h-10 flex items-center justify-center rounded-full text-xl">
              <IoSearch />
            </button>
          </li>
        </ul>
      </div>
    </header>
  );
};

export default Navbar;
