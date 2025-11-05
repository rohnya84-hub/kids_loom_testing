import React from 'react';

const testimonials = [
  {
    quote: "Kids Loom has been a second home for our daughter. The teachers are incredibly caring, and the play-based curriculum has done wonders for her confidence and social skills. We couldn't be happier!",
    name: 'Anjali Sharma',
    role: 'Parent of a Nursery Student',
    avatar: 'https://i.pravatar.cc/150?img=1',
  },
  {
    quote: "The facility is clean, safe, and filled with engaging activities. My son is always excited to go to school in the morning. The regular updates and communication from the staff are fantastic.",
    name: 'Rajesh Patel',
    role: 'Parent of a Playgroup Student',
    avatar: 'https://i.pravatar.cc/150?img=2',
  },
  {
    quote: "We enrolled our child in the day care program, and it's been a lifesaver. The staff is professional, and the environment is so nurturing. It's a huge relief to know he's in such good hands while we're at work.",
    name: 'Priya Mehta',
    role: 'Parent in Day Care Program',
    avatar: 'https://i.pravatar.cc/150?img=3',
  },
];

const TestimonialsSection: React.FC = () => {
  return (
    <section id="testimonials" className="py-24 bg-white scroll-mt-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-4xl font-extrabold text-cyan-600 font-display">What Parents Say</h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-600">
            Hear from members of our happy school community.
          </p>
        </div>
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-orange-50 p-10 rounded-2xl shadow-lg flex flex-col transform hover:-translate-y-2 transition-transform duration-300">
              <div className="flex-grow">
                <svg className="w-10 h-10 text-orange-400" fill="currentColor" viewBox="0 0 32 32" aria-hidden="true">
                  <path d="M9.352 4C4.456 4 1 7.456 1 12.352c0 4.896 3.456 8.352 8.352 8.352 4.896 0 8.352-3.456 8.352-8.352 0-4.896-3.456-8.352-8.352-8.352zm14 0c-4.896 0-8.352 4.456-8.352 8.352 0 4.896 3.456 8.352 8.352 8.352 4.896 0 8.352-3.456 8.352-8.352 0-4.896-3.456-8.352-8.352-8.352z"></path>
                </svg>
                <blockquote className="mt-6 text-gray-700">
                  <p className="text-lg">“{testimonial.quote}”</p>
                </blockquote>
              </div>
              <footer className="mt-8">
                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    <img className="h-12 w-12 rounded-full" src={testimonial.avatar} alt={`Avatar of ${testimonial.name}`} />
                  </div>
                  <div className="ml-4">
                    <div className="text-base font-bold text-gray-900">{testimonial.name}</div>
                    <div className="text-sm text-gray-500">{testimonial.role}</div>
                  </div>
                </div>
              </footer>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;