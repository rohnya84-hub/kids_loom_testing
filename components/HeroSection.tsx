import React from 'react';

const HeroSection: React.FC = () => {
  return (
    <section id="home" className="relative bg-white pt-16 sm:pt-24 lg:pt-32 scroll-mt-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <div className="text-center lg:text-left">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-cyan-600 font-display tracking-tight leading-tight">
              Welcome to Kids Loom
            </h1>
            <h2 className="mt-2 text-3xl sm:text-4xl lg:text-5xl font-extrabold text-orange-500 font-display leading-tight">
              Preschool & Activity Hub
            </h2>
            <p className="mt-6 max-w-3xl mx-auto lg:mx-0 text-lg text-gray-600">
              Weaving bright futures through play, discovery, and joyful learning. A nurturing space where every child's potential is cherished and cultivated.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <a
                href="#admissions"
                className="inline-block bg-orange-500 text-white font-bold py-3 px-8 rounded-full hover:bg-orange-600 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
              >
                Enroll Now
              </a>
              <a
                href="#curriculum"
                className="inline-block bg-cyan-500 text-white font-bold py-3 px-8 rounded-full hover:bg-cyan-600 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
              >
                Our Programs
              </a>
            </div>
          </div>
          <div className="relative">
            <img 
              src="https://picsum.photos/seed/preschool/800/600" 
              alt="Happy children playing at Kids Loom Preschool" 
              className="rounded-3xl shadow-2xl"
            />
            <div className="absolute -top-4 -left-4 w-24 h-24 bg-yellow-300 rounded-full opacity-50 -z-10"></div>
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-cyan-200 rounded-2xl opacity-50 -z-10"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;