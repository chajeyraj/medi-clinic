import React from 'react';
import { Heart, Brain, Eye, Activity, Stethoscope, Thermometer, Bone, Baby } from 'lucide-react';
import { Link } from 'react-router-dom';
const Services: React.FC = () => {
  return <div className="w-full">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-50 to-green-50 py-16">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-gray-800 mb-4">
              Our Medical Services
            </h1>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              We offer a comprehensive range of medical services with
              state-of-the-art technology and expert care to meet all your
              healthcare needs.
            </p>
          </div>
        </div>
      </section>
      {/* Services List */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Service 1 */}
            <div className="bg-white border border-gray-200 rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow">
              <div className="bg-blue-50 p-8 flex justify-center">
                <Stethoscope size={64} className="text-blue-600" />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-3">
                  General Medicine
                </h3>
                <p className="text-gray-600 mb-4">
                  Our general medicine department provides comprehensive care
                  for patients of all ages, diagnosing and treating a wide
                  variety of conditions and diseases.
                </p>
                <ul className="text-gray-600 mb-6 space-y-2">
                  <li className="flex items-center">
                    <span className="mr-2 text-blue-600">•</span>
                    Annual check-ups and preventive care
                  </li>
                  <li className="flex items-center">
                    <span className="mr-2 text-blue-600">•</span>
                    Management of chronic conditions
                  </li>
                  <li className="flex items-center">
                    <span className="mr-2 text-blue-600">•</span>
                    Diagnosis and treatment of illnesses
                  </li>
                </ul>
                <Link to="/appointments" className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md font-medium inline-block">
                  Book Appointment
                </Link>
              </div>
            </div>
            {/* Service 2 */}
            <div className="bg-white border border-gray-200 rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow">
              <div className="bg-blue-50 p-8 flex justify-center">
                <Heart size={64} className="text-blue-600" />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-3">
                  Cardiology
                </h3>
                <p className="text-gray-600 mb-4">
                  Our cardiology department specializes in diagnosing and
                  treating diseases of the heart and blood vessels, using
                  advanced technology and expertise.
                </p>
                <ul className="text-gray-600 mb-6 space-y-2">
                  <li className="flex items-center">
                    <span className="mr-2 text-blue-600">•</span>
                    Electrocardiograms (ECG/EKG)
                  </li>
                  <li className="flex items-center">
                    <span className="mr-2 text-blue-600">•</span>
                    Echocardiograms
                  </li>
                  <li className="flex items-center">
                    <span className="mr-2 text-blue-600">•</span>
                    Cardiac stress testing
                  </li>
                </ul>
                <Link to="/appointments" className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md font-medium inline-block">
                  Book Appointment
                </Link>
              </div>
            </div>
            {/* Service 3 */}
            <div className="bg-white border border-gray-200 rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow">
              <div className="bg-blue-50 p-8 flex justify-center">
                <Brain size={64} className="text-blue-600" />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-3">
                  Neurology
                </h3>
                <p className="text-gray-600 mb-4">
                  Our neurology department focuses on disorders of the nervous
                  system, including the brain, spinal cord, and peripheral
                  nerves.
                </p>
                <ul className="text-gray-600 mb-6 space-y-2">
                  <li className="flex items-center">
                    <span className="mr-2 text-blue-600">•</span>
                    Neurological examinations
                  </li>
                  <li className="flex items-center">
                    <span className="mr-2 text-blue-600">•</span>
                    EEG and EMG testing
                  </li>
                  <li className="flex items-center">
                    <span className="mr-2 text-blue-600">•</span>
                    Headache and stroke management
                  </li>
                </ul>
                <Link to="/appointments" className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md font-medium inline-block">
                  Book Appointment
                </Link>
              </div>
            </div>
            {/* Service 4 */}
            <div className="bg-white border border-gray-200 rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow">
              <div className="bg-blue-50 p-8 flex justify-center">
                <Baby size={64} className="text-blue-600" />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-3">
                  Pediatrics
                </h3>
                <p className="text-gray-600 mb-4">
                  Our pediatric department provides specialized care for
                  infants, children, and adolescents in a child-friendly
                  environment.
                </p>
                <ul className="text-gray-600 mb-6 space-y-2">
                  <li className="flex items-center">
                    <span className="mr-2 text-blue-600">•</span>
                    Well-child visits and vaccinations
                  </li>
                  <li className="flex items-center">
                    <span className="mr-2 text-blue-600">•</span>
                    Growth and development monitoring
                  </li>
                  <li className="flex items-center">
                    <span className="mr-2 text-blue-600">•</span>
                    Pediatric illness treatment
                  </li>
                </ul>
                <Link to="/appointments" className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md font-medium inline-block">
                  Book Appointment
                </Link>
              </div>
            </div>
            {/* Service 5 */}
            <div className="bg-white border border-gray-200 rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow">
              <div className="bg-blue-50 p-8 flex justify-center">
                <Eye size={64} className="text-blue-600" />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-3">
                  Ophthalmology
                </h3>
                <p className="text-gray-600 mb-4">
                  Our ophthalmology department offers comprehensive eye care
                  services for patients of all ages, from routine exams to
                  complex treatments.
                </p>
                <ul className="text-gray-600 mb-6 space-y-2">
                  <li className="flex items-center">
                    <span className="mr-2 text-blue-600">•</span>
                    Vision testing and eye exams
                  </li>
                  <li className="flex items-center">
                    <span className="mr-2 text-blue-600">•</span>
                    Glaucoma and cataract treatment
                  </li>
                  <li className="flex items-center">
                    <span className="mr-2 text-blue-600">•</span>
                    Retinal disorder management
                  </li>
                </ul>
                <Link to="/appointments" className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md font-medium inline-block">
                  Book Appointment
                </Link>
              </div>
            </div>
            {/* Service 6 */}
            <div className="bg-white border border-gray-200 rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow">
              <div className="bg-blue-50 p-8 flex justify-center">
                <Bone size={64} className="text-blue-600" />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-3">
                  Orthopedics
                </h3>
                <p className="text-gray-600 mb-4">
                  Our orthopedic department specializes in the diagnosis and
                  treatment of conditions affecting the musculoskeletal system.
                </p>
                <ul className="text-gray-600 mb-6 space-y-2">
                  <li className="flex items-center">
                    <span className="mr-2 text-blue-600">•</span>
                    Joint pain and arthritis management
                  </li>
                  <li className="flex items-center">
                    <span className="mr-2 text-blue-600">•</span>
                    Fracture care and sports injuries
                  </li>
                  <li className="flex items-center">
                    <span className="mr-2 text-blue-600">•</span>
                    Spine disorders and treatment
                  </li>
                </ul>
                <Link to="/appointments" className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md font-medium inline-block">
                  Book Appointment
                </Link>
              </div>
            </div>
            {/* Service 7 */}
            <div className="bg-white border border-gray-200 rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow">
              <div className="bg-blue-50 p-8 flex justify-center">
                <div size={64} className="text-blue-600" />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-3">
                  Laboratory Services
                </h3>
                <p className="text-gray-600 mb-4">
                  Our state-of-the-art laboratory provides accurate and timely
                  testing services to support diagnosis and treatment plans.
                </p>
                <ul className="text-gray-600 mb-6 space-y-2">
                  <li className="flex items-center">
                    <span className="mr-2 text-blue-600">•</span>
                    Blood tests and analysis
                  </li>
                  <li className="flex items-center">
                    <span className="mr-2 text-blue-600">•</span>
                    Urine and stool sample testing
                  </li>
                  <li className="flex items-center">
                    <span className="mr-2 text-blue-600">•</span>
                    Pathology services
                  </li>
                </ul>
                <Link to="/appointments" className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md font-medium inline-block">
                  Book Appointment
                </Link>
              </div>
            </div>
            {/* Service 8 */}
            <div className="bg-white border border-gray-200 rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow">
              <div className="bg-blue-50 p-8 flex justify-center">
                <Activity size={64} className="text-blue-600" />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-3">
                  Physical Therapy
                </h3>
                <p className="text-gray-600 mb-4">
                  Our physical therapy services help patients recover from
                  injuries, manage chronic conditions, and improve mobility and
                  function.
                </p>
                <ul className="text-gray-600 mb-6 space-y-2">
                  <li className="flex items-center">
                    <span className="mr-2 text-blue-600">•</span>
                    Rehabilitation after surgery or injury
                  </li>
                  <li className="flex items-center">
                    <span className="mr-2 text-blue-600">•</span>
                    Pain management techniques
                  </li>
                  <li className="flex items-center">
                    <span className="mr-2 text-blue-600">•</span>
                    Mobility and strength improvement
                  </li>
                </ul>
                <Link to="/appointments" className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md font-medium inline-block">
                  Book Appointment
                </Link>
              </div>
            </div>
            {/* Service 9 */}
            <div className="bg-white border border-gray-200 rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow">
              <div className="bg-blue-50 p-8 flex justify-center">
                <Thermometer size={64} className="text-blue-600" />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-3">
                  Preventive Care
                </h3>
                <p className="text-gray-600 mb-4">
                  Our preventive care services focus on maintaining good health
                  and preventing disease through regular screenings and
                  lifestyle guidance.
                </p>
                <ul className="text-gray-600 mb-6 space-y-2">
                  <li className="flex items-center">
                    <span className="mr-2 text-blue-600">•</span>
                    Annual physical examinations
                  </li>
                  <li className="flex items-center">
                    <span className="mr-2 text-blue-600">•</span>
                    Health risk assessments
                  </li>
                  <li className="flex items-center">
                    <span className="mr-2 text-blue-600">•</span>
                    Vaccination and immunization
                  </li>
                </ul>
                <Link to="/appointments" className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md font-medium inline-block">
                  Book Appointment
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-blue-800 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-6">
            Need a Specialized Service?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Our team of medical professionals is ready to provide personalized
            care tailored to your specific needs.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link to="/appointments" className="bg-white text-blue-700 hover:bg-gray-100 px-8 py-3 rounded-md font-medium inline-block">
              Book Appointment
            </Link>
            <Link to="/contact" className="bg-transparent hover:bg-blue-700 text-white border border-white px-8 py-3 rounded-md font-medium inline-block">
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>;
};
export default Services;