import React from 'react';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';
const Contact: React.FC = () => {
  return <div className="w-full">
      <section className="bg-gradient-to-r from-blue-50 to-green-50 py-16">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-gray-800 mb-4">
              Contact Us
            </h1>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              We're here to help. Reach out to us with any questions or
              concerns.
            </p>
          </div>
        </div>
      </section>
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <h2 className="text-2xl font-bold text-gray-800 mb-6">
                Get in Touch
              </h2>
              <ul className="space-y-6">
                <li className="flex items-start">
                  <MapPin size={24} className="mr-4 mt-1 text-blue-600 flex-shrink-0" />
                  <span>123 Medical Drive, Healthcare City, NY 10001</span>
                </li>
                <li className="flex items-center">
                  <Phone size={24} className="mr-4 text-blue-600 flex-shrink-0" />
                  <span>(555) 123-4567</span>
                </li>
                <li className="flex items-center">
                  <Mail size={24} className="mr-4 text-blue-600 flex-shrink-0" />
                  <span>contact@mediclinic.com</span>
                </li>
                <li className="flex items-start">
                  <Clock size={24} className="mr-4 mt-1 text-blue-600 flex-shrink-0" />
                  <div>
                    <p>Mon-Fri: 8AM-8PM</p>
                    <p>Sat: 9AM-5PM</p>
                    <p>Sun: Closed</p>
                  </div>
                </li>
              </ul>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-800 mb-6">
                Contact Form
              </h2>
              <p className="text-gray-600 mb-6">
                Coming soon. Our contact form will be available shortly.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>;
};
export default Contact;