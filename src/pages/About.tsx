import React from 'react';
import { Award, Users, Heart, Clock } from 'lucide-react';
const About: React.FC = () => {
  return <div className="w-full">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-50 to-green-50 py-16">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-gray-800 mb-4">
              About MediClinic
            </h1>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Learn about our mission, our values, and the dedicated team that
              makes MediClinic a leader in healthcare.
            </p>
          </div>
        </div>
      </section>
      {/* Mission & Vision */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-800 mb-6">
                Our Mission & Vision
              </h2>
              <p className="text-gray-600 mb-6">
                At MediClinic, our mission is to provide exceptional,
                compassionate healthcare services that improve the quality of
                life for our patients and communities. We strive to be at the
                forefront of medical innovation while maintaining a personal
                touch in all our patient interactions.
              </p>
              <p className="text-gray-600">
                Our vision is to be the healthcare provider of choice,
                recognized for clinical excellence, outstanding patient
                experience, and innovative approaches to healthcare delivery. We
                aim to create a healthier community through education,
                prevention, and cutting-edge treatments.
              </p>
            </div>
            <div>
              <img src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=800&auto=format&fit=crop" alt="Medical professionals in a meeting" className="rounded-lg shadow-lg w-full h-auto" />
            </div>
          </div>
        </div>
      </section>
      {/* Our Values */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">
              Our Core Values
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              These principles guide our decisions, actions, and interactions
              every day.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Value 1 */}
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <div className="bg-blue-100 p-3 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Heart size={32} className="text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">
                Compassion
              </h3>
              <p className="text-gray-600">
                We treat each patient with kindness, empathy, and respect,
                recognizing their unique needs and concerns.
              </p>
            </div>
            {/* Value 2 */}
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <div className="bg-blue-100 p-3 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Award size={32} className="text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">
                Excellence
              </h3>
              <p className="text-gray-600">
                We are committed to the highest standards of quality and safety
                in everything we do.
              </p>
            </div>
            {/* Value 3 */}
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <div className="bg-blue-100 p-3 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Users size={32} className="text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">Teamwork</h3>
              <p className="text-gray-600">
                We collaborate across disciplines to provide comprehensive,
                coordinated care for our patients.
              </p>
            </div>
            {/* Value 4 */}
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <div className="bg-blue-100 p-3 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Clock size={32} className="text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">
                Innovation
              </h3>
              <p className="text-gray-600">
                We embrace new technologies and approaches to continuously
                improve patient care and outcomes.
              </p>
            </div>
          </div>
        </div>
      </section>
      {/* History Timeline */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">
              Our History
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              From our humble beginnings to becoming a leading healthcare
              provider.
            </p>
          </div>
          <div className="relative">
            {/* Timeline line */}
            <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-blue-200"></div>
            {/* Timeline items */}
            <div className="space-y-12">
              {/* 1995 */}
              <div className="flex flex-col md:flex-row items-center">
                <div className="md:w-1/2 md:pr-12 md:text-right mb-4 md:mb-0">
                  <h3 className="text-xl font-bold text-gray-800 mb-2">1995</h3>
                  <p className="text-gray-600">
                    MediClinic was founded with a small team of 5 doctors and 10
                    staff members, dedicated to serving the local community.
                  </p>
                </div>
                <div className="md:w-1/2 md:pl-12 hidden md:block">
                  <div className="bg-blue-500 w-6 h-6 rounded-full border-4 border-white shadow"></div>
                </div>
              </div>
              {/* 2005 */}
              <div className="flex flex-col md:flex-row items-center">
                <div className="md:w-1/2 md:pr-12 hidden md:block">
                  <div className="bg-blue-500 w-6 h-6 rounded-full border-4 border-white shadow float-right"></div>
                </div>
                <div className="md:w-1/2 md:pl-12 mb-4 md:mb-0">
                  <h3 className="text-xl font-bold text-gray-800 mb-2">2005</h3>
                  <p className="text-gray-600">
                    Expanded our facilities to include specialized departments
                    for cardiology, neurology, and pediatrics.
                  </p>
                </div>
              </div>
              {/* 2012 */}
              <div className="flex flex-col md:flex-row items-center">
                <div className="md:w-1/2 md:pr-12 md:text-right mb-4 md:mb-0">
                  <h3 className="text-xl font-bold text-gray-800 mb-2">2012</h3>
                  <p className="text-gray-600">
                    Introduced state-of-the-art diagnostic equipment and
                    launched our electronic health records system.
                  </p>
                </div>
                <div className="md:w-1/2 md:pl-12 hidden md:block">
                  <div className="bg-blue-500 w-6 h-6 rounded-full border-4 border-white shadow"></div>
                </div>
              </div>
              {/* 2018 */}
              <div className="flex flex-col md:flex-row items-center">
                <div className="md:w-1/2 md:pr-12 hidden md:block">
                  <div className="bg-blue-500 w-6 h-6 rounded-full border-4 border-white shadow float-right"></div>
                </div>
                <div className="md:w-1/2 md:pl-12 mb-4 md:mb-0">
                  <h3 className="text-xl font-bold text-gray-800 mb-2">2018</h3>
                  <p className="text-gray-600">
                    Received national recognition for excellence in patient care
                    and opened our second location.
                  </p>
                </div>
              </div>
              {/* Today */}
              <div className="flex flex-col md:flex-row items-center">
                <div className="md:w-1/2 md:pr-12 md:text-right mb-4 md:mb-0">
                  <h3 className="text-xl font-bold text-gray-800 mb-2">
                    Today
                  </h3>
                  <p className="text-gray-600">
                    Now serving over 50,000 patients annually with a team of
                    100+ healthcare professionals dedicated to improving lives.
                  </p>
                </div>
                <div className="md:w-1/2 md:pl-12 hidden md:block">
                  <div className="bg-green-500 w-6 h-6 rounded-full border-4 border-white shadow"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Achievements */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">
              Our Achievements
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Recognition of our commitment to excellence in healthcare.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Achievement 1 */}
            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="flex items-center mb-4">
                <Award size={24} className="text-blue-600 mr-3" />
                <h3 className="text-xl font-bold text-gray-800">
                  Excellence in Patient Care
                </h3>
              </div>
              <p className="text-gray-600">
                Awarded the National Healthcare Excellence Award for three
                consecutive years (2019-2021).
              </p>
            </div>
            {/* Achievement 2 */}
            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="flex items-center mb-4">
                <Award size={24} className="text-blue-600 mr-3" />
                <h3 className="text-xl font-bold text-gray-800">
                  Top Hospital Rating
                </h3>
              </div>
              <p className="text-gray-600">
                Received a 5-star rating from the Healthcare Quality Association
                for exceptional service standards.
              </p>
            </div>
            {/* Achievement 3 */}
            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="flex items-center mb-4">
                <Award size={24} className="text-blue-600 mr-3" />
                <h3 className="text-xl font-bold text-gray-800">
                  Community Service
                </h3>
              </div>
              <p className="text-gray-600">
                Recognized for our community outreach programs providing free
                health screenings to underserved populations.
              </p>
            </div>
          </div>
        </div>
      </section>
      {/* Clinic Photos */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">
              Our Facilities
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Take a look at our modern, comfortable facilities designed with
              patient care in mind.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <img src="https://images.unsplash.com/photo-1519494080410-f9aa76cb4283?q=80&w=600&auto=format&fit=crop" alt="Reception area" className="rounded-lg shadow-md w-full h-64 object-cover" />
            <img src="https://images.unsplash.com/photo-1504439468489-c8920d796a29?q=80&w=600&auto=format&fit=crop" alt="Examination room" className="rounded-lg shadow-md w-full h-64 object-cover" />
            <img src="https://images.unsplash.com/photo-1516549655169-df83a0774514?q=80&w=600&auto=format&fit=crop" alt="Laboratory" className="rounded-lg shadow-md w-full h-64 object-cover" />
            <img src="https://images.unsplash.com/photo-1581056771107-24ca5f033842?q=80&w=600&auto=format&fit=crop" alt="Waiting area" className="rounded-lg shadow-md w-full h-64 object-cover" />
            <img src="https://images.unsplash.com/photo-1527613426441-4da17471b66d?q=80&w=600&auto=format&fit=crop" alt="MRI machine" className="rounded-lg shadow-md w-full h-64 object-cover" />
            <img src="https://images.unsplash.com/photo-1571772996211-2f02c9727629?q=80&w=600&auto=format&fit=crop" alt="Consultation room" className="rounded-lg shadow-md w-full h-64 object-cover" />
          </div>
        </div>
      </section>
    </div>;
};
export default About;