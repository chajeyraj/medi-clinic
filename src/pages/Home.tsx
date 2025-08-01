import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Activity, UserPlus, Stethoscope, Heart, Brain, Eye } from 'lucide-react';
const Home: React.FC = () => {
  return <div className="w-full">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-50 to-green-50 py-16 md:py-24">
        <div className="container mx-auto px-4 flex flex-col md:flex-row items-center">
          <div className="md:w-1/2 mb-8 md:mb-0">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
              Your Health Is Our Priority
            </h1>
            <p className="text-lg text-gray-600 mb-6">
              Experience exceptional healthcare with our team of dedicated
              professionals. We're committed to providing personalized care for
              you and your family.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/appointments" className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-md font-medium text-center">
                Book Appointment
              </Link>
              <Link to="/services" className="bg-white hover:bg-gray-100 text-blue-600 border border-blue-600 px-6 py-3 rounded-md font-medium text-center">
                Our Services
              </Link>
            </div>
          </div>
          <div className="md:w-1/2">
            <img src="https://images.unsplash.com/photo-1631815588090-d4bfec5b1ccb?q=80&w=1200&auto=format&fit=crop&ixlib=rb-4.0.3" alt="Healthcare professionals" className="rounded-lg shadow-xl w-full h-auto" />
          </div>
        </div>
      </section>
      {/* Services Overview */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">
              Our Medical Services
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              We offer a wide range of medical services to meet all your
              healthcare needs with state-of-the-art facilities and expert care.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Service 1 */}
            <div className="bg-blue-50 rounded-lg p-6 hover:shadow-md transition-shadow">
              <div className="bg-blue-100 p-3 rounded-full w-14 h-14 flex items-center justify-center mb-4">
                <Stethoscope size={28} className="text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">
                General Medicine
              </h3>
              <p className="text-gray-600 mb-4">
                Comprehensive care for patients of all ages, treating a wide
                variety of conditions and diseases.
              </p>
              <Link to="/services" className="text-blue-600 hover:text-blue-800 font-medium">
                Learn more →
              </Link>
            </div>
            {/* Service 2 */}
            <div className="bg-blue-50 rounded-lg p-6 hover:shadow-md transition-shadow">
              <div className="bg-blue-100 p-3 rounded-full w-14 h-14 flex items-center justify-center mb-4">
                <Heart size={28} className="text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">
                Cardiology
              </h3>
              <p className="text-gray-600 mb-4">
                Specialized care for heart conditions with advanced diagnostic
                and treatment options.
              </p>
              <Link to="/services" className="text-blue-600 hover:text-blue-800 font-medium">
                Learn more →
              </Link>
            </div>
            {/* Service 3 */}
            <div className="bg-blue-50 rounded-lg p-6 hover:shadow-md transition-shadow">
              <div className="bg-blue-100 p-3 rounded-full w-14 h-14 flex items-center justify-center mb-4">
                <div size={28} className="text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">
                Lab Testing
              </h3>
              <p className="text-gray-600 mb-4">
                Comprehensive laboratory services with quick and accurate
                results for better diagnosis.
              </p>
              <Link to="/services" className="text-blue-600 hover:text-blue-800 font-medium">
                Learn more →
              </Link>
            </div>
            {/* Service 4 */}
            <div className="bg-blue-50 rounded-lg p-6 hover:shadow-md transition-shadow">
              <div className="bg-blue-100 p-3 rounded-full w-14 h-14 flex items-center justify-center mb-4">
                <Brain size={28} className="text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">
                Neurology
              </h3>
              <p className="text-gray-600 mb-4">
                Expert care for disorders of the nervous system, brain, and
                spinal cord.
              </p>
              <Link to="/services" className="text-blue-600 hover:text-blue-800 font-medium">
                Learn more →
              </Link>
            </div>
            {/* Service 5 */}
            <div className="bg-blue-50 rounded-lg p-6 hover:shadow-md transition-shadow">
              <div className="bg-blue-100 p-3 rounded-full w-14 h-14 flex items-center justify-center mb-4">
                <Eye size={28} className="text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">
                Ophthalmology
              </h3>
              <p className="text-gray-600 mb-4">
                Complete eye care services including routine exams and treatment
                for eye diseases.
              </p>
              <Link to="/services" className="text-blue-600 hover:text-blue-800 font-medium">
                Learn more →
              </Link>
            </div>
            {/* Service 6 */}
            <div className="bg-blue-50 rounded-lg p-6 hover:shadow-md transition-shadow">
              <div className="bg-blue-100 p-3 rounded-full w-14 h-14 flex items-center justify-center mb-4">
                <Activity size={28} className="text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">
                Physical Therapy
              </h3>
              <p className="text-gray-600 mb-4">
                Rehabilitation services to help patients recover from injuries
                and manage chronic conditions.
              </p>
              <Link to="/services" className="text-blue-600 hover:text-blue-800 font-medium">
                Learn more →
              </Link>
            </div>
          </div>
          <div className="text-center mt-12">
            <Link to="/services" className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-md font-medium inline-block">
              View All Services
            </Link>
          </div>
        </div>
      </section>
      {/* Doctor Highlights */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">
              Meet Our Doctors
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Our team of highly qualified medical professionals is dedicated to
              providing the best care possible.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Doctor 1 */}
            <div className="bg-white rounded-lg overflow-hidden shadow-md">
              <img src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=600&auto=format&fit=crop" alt="Dr. Sarah Johnson" className="w-full h-64 object-cover object-center" />
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-1">
                  Dr. Sarah Johnson
                </h3>
                <p className="text-blue-600 font-medium mb-3">Cardiologist</p>
                <p className="text-gray-600 mb-4">
                  Specializing in cardiovascular health with over 15 years of
                  experience in treating heart conditions.
                </p>
                <Link to="/doctors" className="text-blue-600 hover:text-blue-800 font-medium">
                  View Profile →
                </Link>
              </div>
            </div>
            {/* Doctor 2 */}
            <div className="bg-white rounded-lg overflow-hidden shadow-md">
              <img src="https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=600&auto=format&fit=crop" alt="Dr. Michael Chen" className="w-full h-64 object-cover object-center" />
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-1">
                  Dr. Michael Chen
                </h3>
                <p className="text-blue-600 font-medium mb-3">Neurologist</p>
                <p className="text-gray-600 mb-4">
                  Expert in diagnosing and treating disorders of the nervous
                  system with a focus on stroke prevention.
                </p>
                <Link to="/doctors" className="text-blue-600 hover:text-blue-800 font-medium">
                  View Profile →
                </Link>
              </div>
            </div>
            {/* Doctor 3 */}
            <div className="bg-white rounded-lg overflow-hidden shadow-md">
              <img src="https://images.unsplash.com/photo-1594824476967-48c8b964273f?q=80&w=600&auto=format&fit=crop" alt="Dr. Emily Rodriguez" className="w-full h-64 object-cover object-center" />
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-1">
                  Dr. Emily Rodriguez
                </h3>
                <p className="text-blue-600 font-medium mb-3">Pediatrician</p>
                <p className="text-gray-600 mb-4">
                  Dedicated to providing compassionate care for children from
                  infancy through adolescence.
                </p>
                <Link to="/doctors" className="text-blue-600 hover:text-blue-800 font-medium">
                  View Profile →
                </Link>
              </div>
            </div>
          </div>
          <div className="text-center mt-12">
            <Link to="/doctors" className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-md font-medium inline-block">
              View All Doctors
            </Link>
          </div>
        </div>
      </section>
      {/* Testimonials */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">
              Patient Testimonials
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              See what our patients have to say about their experience at
              MediClinic.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Testimonial 1 */}
            <div className="bg-blue-50 p-6 rounded-lg">
              <div className="flex items-center mb-4">
                <div className="mr-4">
                  <img src="https://randomuser.me/api/portraits/women/45.jpg" alt="Patient" className="w-16 h-16 rounded-full object-cover" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-800">Jennifer L.</h4>
                  <p className="text-gray-600">Cardiology Patient</p>
                </div>
              </div>
              <p className="text-gray-700 italic">
                "The care I received at MediClinic was exceptional. Dr. Johnson
                took the time to explain my condition and treatment options
                thoroughly. The staff was friendly and professional."
              </p>
            </div>
            {/* Testimonial 2 */}
            <div className="bg-blue-50 p-6 rounded-lg">
              <div className="flex items-center mb-4">
                <div className="mr-4">
                  <img src="https://randomuser.me/api/portraits/men/32.jpg" alt="Patient" className="w-16 h-16 rounded-full object-cover" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-800">Robert T.</h4>
                  <p className="text-gray-600">Physical Therapy Patient</p>
                </div>
              </div>
              <p className="text-gray-700 italic">
                "After my knee surgery, the physical therapy team at MediClinic
                helped me recover faster than I expected. Their expertise and
                encouragement made all the difference."
              </p>
            </div>
            {/* Testimonial 3 */}
            <div className="bg-blue-50 p-6 rounded-lg">
              <div className="flex items-center mb-4">
                <div className="mr-4">
                  <img src="https://randomuser.me/api/portraits/women/68.jpg" alt="Patient" className="w-16 h-16 rounded-full object-cover" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-800">Maria S.</h4>
                  <p className="text-gray-600">Pediatrics Patient Parent</p>
                </div>
              </div>
              <p className="text-gray-700 italic">
                "Dr. Rodriguez is amazing with kids! My son usually hates doctor
                visits, but she makes him feel comfortable and at ease. The
                clinic's child-friendly environment is also a plus."
              </p>
            </div>
          </div>
        </div>
      </section>
      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-blue-800 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-6">
            Ready to Schedule Your Visit?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Book an appointment today and take the first step towards better
            health.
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
export default Home;