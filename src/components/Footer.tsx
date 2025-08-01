import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, Clock, MapPin, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';
const Footer: React.FC = () => {
  return <footer className="bg-gray-800 text-gray-200">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Clinic Info */}
          <div>
            <h3 className="text-xl font-bold mb-4">MediClinic</h3>
            <p className="mb-4">
              Providing quality healthcare services with compassion and care
              since 1995.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-blue-400">
                <Facebook size={20} />
              </a>
              <a href="#" className="hover:text-blue-400">
                <Twitter size={20} />
              </a>
              <a href="#" className="hover:text-blue-400">
                <Instagram size={20} />
              </a>
              <a href="#" className="hover:text-blue-400">
                <Linkedin size={20} />
              </a>
            </div>
          </div>
          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="hover:text-blue-400">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-blue-400">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-blue-400">
                  Services
                </Link>
              </li>
              <li>
                <Link to="/doctors" className="hover:text-blue-400">
                  Our Doctors
                </Link>
              </li>
              <li>
                <Link to="/appointments" className="hover:text-blue-400">
                  Appointments
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-blue-400">
                  Contact
                </Link>
              </li>
            </ul>
          </div>
          {/* Services */}
          <div>
            <h3 className="text-xl font-bold mb-4">Our Services</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/services" className="hover:text-blue-400">
                  General Medicine
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-blue-400">
                  Pediatrics
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-blue-400">
                  Cardiology
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-blue-400">
                  Orthopedics
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-blue-400">
                  Dermatology
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-blue-400">
                  Lab Testing
                </Link>
              </li>
            </ul>
          </div>
          {/* Contact */}
          <div>
            <h3 className="text-xl font-bold mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start">
                <MapPin size={20} className="mr-2 mt-1 flex-shrink-0" />
                <span>123 Medical Drive, Healthcare City, NY 10001</span>
              </li>
              <li className="flex items-center">
                <Phone size={20} className="mr-2 flex-shrink-0" />
                <span>(555) 123-4567</span>
              </li>
              <li className="flex items-center">
                <Mail size={20} className="mr-2 flex-shrink-0" />
                <span>contact@mediclinic.com</span>
              </li>
              <li className="flex items-start">
                <Clock size={20} className="mr-2 mt-1 flex-shrink-0" />
                <span>
                  Mon-Fri: 8AM-8PM
                  <br />
                  Sat: 9AM-5PM
                  <br />
                  Sun: Closed
                </span>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-700 mt-8 pt-6 text-center">
          <p>
            &copy; {new Date().getFullYear()} MediClinic. All rights reserved.
          </p>
        </div>
      </div>
    </footer>;
};
export default Footer;