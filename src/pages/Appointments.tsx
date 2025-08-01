import React from 'react';
const Appointments: React.FC = () => {
  return <div className="w-full">
      <section className="bg-gradient-to-r from-blue-50 to-green-50 py-16">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-gray-800 mb-4">
              Book an Appointment
            </h1>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Schedule a visit with our healthcare professionals.
            </p>
          </div>
        </div>
      </section>
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800">Coming Soon</h2>
            <p className="text-gray-600">
              Our online appointment booking system will be available shortly.
            </p>
          </div>
        </div>
      </section>
    </div>;
};
export default Appointments;