import React from 'react';

const ContactSection: React.FC = () => {
  return (
    <section id="contact" className="py-24 bg-white scroll-mt-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-4xl font-extrabold text-orange-500 font-display">Get in Touch</h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-600">
            We'd love to hear from you! Visit us, give us a call, or send us an email.
          </p>
        </div>
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          
          {/* Contact Info */}
          <div className="bg-orange-50 p-10 rounded-2xl shadow-lg text-center transition-all duration-300 border border-transparent hover:border-orange-200 hover:shadow-xl">
            <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-orange-500 text-white">
              <svg className="h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
            </div>
            <h3 className="mt-6 text-xl font-bold font-display text-gray-900">Phone</h3>
            <p className="mt-2 text-gray-600">+1 (234) 567-890</p>
            <h3 className="mt-6 text-xl font-bold font-display text-gray-900">Email</h3>
            <p className="mt-2 text-gray-600">contact@kidsloom.com</p>
          </div>

          {/* Address */}
          <div className="bg-cyan-50 p-10 rounded-2xl shadow-lg text-center transition-all duration-300 border border-transparent hover:border-cyan-200 hover:shadow-xl">
            <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-cyan-500 text-white">
              <svg className="h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
            </div>
            <h3 className="mt-6 text-xl font-bold font-display text-gray-900">Address</h3>
            <p className="mt-2 text-gray-600">123 Fun Lane, Joyville,<br /> Rajkot, Gujarat 45678</p>
          </div>
          
          {/* Hours */}
          <div className="bg-yellow-50 p-10 rounded-2xl shadow-lg text-center transition-all duration-300 border border-transparent hover:border-yellow-200 hover:shadow-xl">
            <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-yellow-400 text-white">
             <svg className="h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
            </div>
            <h3 className="mt-6 text-xl font-bold font-display text-gray-900">Hours</h3>
            <p className="mt-2 text-gray-600">Mon - Fri: 8:00 AM - 6:00 PM</p>
            <p className="mt-1 text-gray-600">Sat - Sun: Closed</p>
          </div>

        </div>
        <div className="mt-16 h-96 bg-gray-200 rounded-2xl shadow-lg overflow-hidden">
           <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d236295.6413898956!2d70.65545892787719!3d22.2734736233481!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3959c98ac714000d%3A0x3a2d539506d33385!2sRajkot%2C%2Gaspujarat%2C%20India!5e0!3m2!1sen!2sus!4v1716499313337!5m2!1sen!2sus" 
            width="100%" 
            height="100%" 
            style={{ border:0 }} 
            allowFullScreen={true}
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
            title="Kids Loom Preschool Location in Rajkot, Gujarat"
            ></iframe>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;