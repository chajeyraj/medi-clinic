import React from 'react';
const Auth: React.FC = () => {
  return <div className="w-full">
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-md mx-auto bg-white rounded-lg shadow-md overflow-hidden">
            <div className="bg-blue-600 py-4 px-6">
              <h2 className="text-2xl font-bold text-white">Patient Login</h2>
            </div>
            <div className="p-6">
              <p className="text-gray-600 mb-6">
                Login functionality coming soon. This page will allow patients
                to access their medical records and appointments.
              </p>
              <div className="text-center">
                <button disabled className="bg-blue-600 text-white px-6 py-2 rounded-md font-medium opacity-50 cursor-not-allowed">
                  Login
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>;
};
export default Auth;