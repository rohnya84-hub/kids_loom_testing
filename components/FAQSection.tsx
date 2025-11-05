import React, { useState } from 'react';

const faqData = [
  {
    question: 'What is the student-to-teacher ratio?',
    answer: 'We maintain a low student-to-teacher ratio to ensure personalized attention. For our Playgroup, it is 8:1, for Nursery it is 10:1, and for Junior and Senior KG, it is 12:1.',
  },
  {
    question: 'What are the school hours and day care timings?',
    answer: 'Our preschool program runs from 9:00 AM to 12:30 PM. Our full-day day care facility is available from 8:00 AM to 6:00 PM, with flexible options for parents.',
  },
  {
    question: 'Do you provide meals and snacks?',
    answer: 'Yes, we provide nutritious, freshly prepared vegetarian meals and snacks for our day care students. The menu is planned weekly to ensure a balanced diet. Preschool students should bring a healthy snack from home.',
  },
  {
    question: 'What is your approach to discipline?',
    answer: 'We believe in positive reinforcement and redirection. Our teachers guide children to understand their emotions and make good choices in a respectful and caring manner. We focus on building self-discipline and empathy.',
  },
  {
    question: 'How do you communicate with parents?',
    answer: 'We believe in a strong home-school partnership. We provide regular updates through a dedicated mobile app, conduct parent-teacher meetings twice a year, and are always available for a scheduled chat to discuss your child\'s progress.',
  },
];

const FAQSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-24 bg-orange-50 scroll-mt-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-4xl font-extrabold text-orange-500 font-display">Frequently Asked Questions</h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-600">
            Have questions? We've got answers. Here are some of the most common queries from parents.
          </p>
        </div>
        <div className="mt-12 max-w-3xl mx-auto">
          <div className="space-y-4">
            {faqData.map((faq, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-md overflow-hidden transition-all duration-300">
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full flex justify-between items-center text-left p-6 hover:bg-orange-50 focus:outline-none"
                  aria-expanded={openIndex === index}
                  aria-controls={`faq-answer-${index}`}
                >
                  <h3 className="text-lg font-semibold text-cyan-700">{faq.question}</h3>
                  <span className={`transform transition-transform duration-300 ${openIndex === index ? 'rotate-180' : 'rotate-0'}`}>
                    <svg className="w-6 h-6 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                  </span>
                </button>
                <div
                  id={`faq-answer-${index}`}
                  className={`grid overflow-hidden transition-all duration-500 ease-in-out ${
                    openIndex === index ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                  }`}
                >
                  <div className="min-h-0">
                    <div className="px-6 pb-6 text-gray-600">
                      <p>{faq.answer}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;