import React from 'react';

const Header = () => {
  return (
    <header className="bg-gray-800 text-white p-4">
      <div className="container mx-auto flex justify-between items-center">
        <h1 className="text-2xl font-bold">Electrical Services</h1>
        <nav>
          <ul className="flex space-x-4">
            <li><a href="#services" className="hover:text-gray-400">Services</a></li>
            <li><a href="#portfolio" className="hover:text-gray-400">Portfolio</a></li>
            <li><a href="#contact" className="hover:text-gray-400">Contact</a></li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;
