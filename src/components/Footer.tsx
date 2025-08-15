import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white p-4 text-center">
      <p>&copy; {new Date().getFullYear()} Electrical Services. All rights reserved.</p>
      <p>Made with ❤️ in Nigeria</p>
    </footer>
  );
};

export default Footer;
