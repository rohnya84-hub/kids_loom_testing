import React from 'react';

const features = [
  { name: 'Safe & Secure Environment', description: 'CCTV surveillance and trained staff ensure your child\'s safety at all times.' },
  { name: 'Flexible Timings', description: 'We offer full-day and half-day programs to suit the needs of working parents.' },
  { name: 'Nutritious Meals', description: 'Freshly prepared, balanced meals and snacks to keep your little ones energized.' },
  { name: 'Engaging Activities', description: 'A mix of structured and free play, including art, music, and outdoor time.' },
  { name: 'Homework Assistance', description: 'We provide support for older children with their school homework.' },
  { name: 'Hygienic Spaces', description: 'Regular sanitization of premises and play areas to maintain a healthy environment.' },
];

const DayCareSection: React.FC = () => {
  return (
    <section id="daycare" className="py-24 bg-white scroll-mt-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-extrabold text-orange-500 font-display">Onsite Day Care</h2>
            <p className="mt-4 text-lg text-gray-600">
              A home away from home for your child. Our day care program provides a warm, stimulating, and caring environment where children can learn, play, and grow with confidence.
            </p>
            <dl className="mt-12 space-y-10">
              {features.map((feature) => (
                <div key={feature.name} className="relative">
                  <dt>
                    <div className="absolute flex items-center justify-center h-10 w-10 rounded-md bg-cyan-500 text-white">
                      <svg className="h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <p className="ml-14 text-lg leading-6 font-medium text-gray-900">{feature.name}</p>
                  </dt>
                  <dd className="mt-1 ml-14 text-base text-gray-600">{feature.description}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="mt-10 lg:mt-0">
            <img 
              className="mx-auto rounded-3xl shadow-xl" 
              src="https://picsum.photos/seed/daycare/600/700" 
              alt="Child in a safe and happy day care environment" 
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default DayCareSection;