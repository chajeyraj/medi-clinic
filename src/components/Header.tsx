import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { MenuIcon, X as CloseIcon } from 'lucide-react';
const Header: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };
  return <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <Link to="/" className="flex items-center">
          <span className="text-blue-600 font-bold text-2xl">
            Medi<span className="text-green-500">Clinic</span>
          </span>
        </Link>
        {/* Desktop Navigation */}
        <nav className="hidden md:flex space-x-8">
          <Link to="/" className="text-gray-700 hover:text-blue-600 font-medium">
            Home
          </Link>
          <Link to="/about" className="text-gray-700 hover:text-blue-600 font-medium">
            About
          </Link>
          <Link to="/services" className="text-gray-700 hover:text-blue-600 font-medium">
            Services
          </Link>
          <Link to="/doctors" className="text-gray-700 hover:text-blue-600 font-medium">
            Doctors
          </Link>
          <Link to="/appointments" className="text-gray-700 hover:text-blue-600 font-medium">
            Appointments
          </Link>
          <Link to="/contact" className="text-gray-700 hover:text-blue-600 font-medium">
            Contact
          </Link>
        </nav>
        <div className="hidden md:block">
          <Link to="/login" className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-md font-medium">
            Patient Login
          </Link>
        </div>
        {/* Mobile menu button */}
        <button className="md:hidden text-gray-700" onClick={toggleMobileMenu}>
          {mobileMenuOpen ? <CloseIcon size={24} /> : <MenuIcon size={24} />}
        </button>
      </div>
      {/* Mobile Navigation */}
      {mobileMenuOpen && <div className="md:hidden bg-white border-t">
          <div className="container mx-auto px-4 py-3 flex flex-col space-y-3">
            <Link to="/" className="text-gray-700 hover:text-blue-600 py-2 font-medium" onClick={toggleMobileMenu}>
              Home
            </Link>
            <Link to="/about" className="text-gray-700 hover:text-blue-600 py-2 font-medium" onClick={toggleMobileMenu}>
              About
            </Link>
            <Link to="/services" className="text-gray-700 hover:text-blue-600 py-2 font-medium" onClick={toggleMobileMenu}>
              Services
            </Link>
            <Link to="/doctors" className="text-gray-700 hover:text-blue-600 py-2 font-medium" onClick={toggleMobileMenu}>
              Doctors
            </Link>
            <Link to="/appointments" className="text-gray-700 hover:text-blue-600 py-2 font-medium" onClick={toggleMobileMenu}>
              Appointments
            </Link>
            <Link to="/contact" className="text-gray-700 hover:text-blue-600 py-2 font-medium" onClick={toggleMobileMenu}>
              Contact
            </Link>
            <Link to="/login" className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md font-medium text-center" onClick={toggleMobileMenu}>
              Patient Login
            </Link>
          </div>
        </div>}
    </header>;
};
export default Header;