import React from 'react';

const programs = [
  {
    name: 'Playgroup (1.5 - 2.5 Yrs)',
    description: 'A gentle introduction to school life, focusing on sensory exploration, motor skills, and social interaction through guided play.',
    icon: 'M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z',
    color: 'bg-yellow-400',
  },
  {
    name: 'Nursery (2.5 - 3.5 Yrs)',
    description: 'Building foundational skills in language, numeracy, and creativity. We encourage curiosity and a love for learning in a structured yet fun environment.',
    icon: 'M15.964 2.276a1 1 0 00-1.393-.243l-3.333 2a1 1 0 00-.538.895v5.144a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664L15.964 2.276z',
    color: 'bg-orange-500',
  },
  {
    name: 'Junior KG (3.5 - 4.5 Yrs)',
    description: 'Preparing for formal schooling with an emphasis on pre-reading, writing, and logical thinking, all taught through engaging activities and projects.',
    icon: 'M11.64 4.53a1 1 0 00-1.28 0l-3.333 3a1 1 0 00-.538.895v5.144a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664l-3.197-2.132z',
    color: 'bg-cyan-500',
  },
  {
    name: 'Senior KG (4.5 - 5.5 Yrs)',
    description: 'A comprehensive program that ensures a smooth transition to primary school. Focuses on advanced concepts, problem-solving, and confidence-building.',
    icon: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 14H9V8h2v8zm4 0h-2V8h2v8z',
    color: 'bg-teal-500',
  },
];

const CurriculumSection: React.FC = () => {
  return (
    <section id="curriculum" className="py-24 bg-orange-50 scroll-mt-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-4xl font-extrabold text-cyan-600 font-display">Our Curriculum</h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-600">
            A balanced approach to learning that nurtures the whole child - intellectually, socially, emotionally, and physically.
          </p>
        </div>
        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {programs.map((program) => (
            <div key={program.name} className="bg-white p-10 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 transform hover:-translate-y-2">
              <div className={`flex items-center justify-center h-16 w-16 rounded-full ${program.color} text-white`}>
                <svg className="h-8 w-8" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={program.icon} />
                </svg>
              </div>
              <h3 className="mt-6 text-xl font-bold font-display text-gray-900">{program.name}</h3>
              <p className="mt-2 text-base text-gray-600">{program.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CurriculumSection;