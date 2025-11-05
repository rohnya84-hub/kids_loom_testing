import React, { useState } from 'react';

const AdmissionsSection: React.FC = () => {
  const [formData, setFormData] = useState({
    parentName: '',
    childName: '',
    childAge: '',
    email: '',
    phone: '',
    message: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // Basic validation
    if (!formData.parentName || !formData.childName || !formData.childAge || !formData.email || !formData.phone) {
      setError('Please fill in all required fields.');
      return;
    }
    setError('');
    
    // --- Developer Note ---
    // In a real-world application, this is where you would send the `formData`
    // to a backend service (e.g., a Google Cloud Function).
    // The backend service would then handle writing the data to a CSV file in a GCS bucket.
    // The frontend should NOT handle file writing directly due to security and technical limitations.
    // For this static demonstration, we will simulate a successful submission.
    
    console.log('Form data submitted:', formData);
    setIsSubmitted(true);
    
    // Reset form after a few seconds
    setTimeout(() => {
        setIsSubmitted(false);
        setFormData({
            parentName: '',
            childName: '',
            childAge: '',
            email: '',
            phone: '',
            message: '',
        });
    }, 5000);
  };

  return (
    <section id="admissions" className="py-24 bg-orange-50 scroll-mt-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-4xl font-extrabold text-cyan-600 font-display">Admissions Open</h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-600">
            Join the Kids Loom family! Fill out the form below to start the admission process. We're excited to welcome your child.
          </p>
        </div>
        <div className="mt-12 max-w-2xl mx-auto" aria-live="polite">
          {isSubmitted ? (
            <div className="bg-green-100 border-l-4 border-green-500 text-green-700 p-4 rounded-md" role="alert">
              <p className="font-bold">Thank You!</p>
              <p>Your inquiry has been received. Our admissions team will get in touch with you shortly.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="bg-white p-8 rounded-2xl shadow-lg space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="parentName" className="block text-sm font-medium text-gray-700">Parent's Name*</label>
                  <input type="text" name="parentName" id="parentName" value={formData.parentName} onChange={handleChange} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-orange-300 focus:border-transparent" required aria-required="true" />
                </div>
                <div>
                  <label htmlFor="childName" className="block text-sm font-medium text-gray-700">Child's Name*</label>
                  <input type="text" name="childName" id="childName" value={formData.childName} onChange={handleChange} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-orange-300 focus:border-transparent" required aria-required="true" />
                </div>
                 <div>
                  <label htmlFor="childAge" className="block text-sm font-medium text-gray-700">Child's Age*</label>
                  <input type="text" name="childAge" id="childAge" value={formData.childAge} onChange={handleChange} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-orange-300 focus:border-transparent" required aria-required="true" />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-700">Phone Number*</label>
                  <input type="tel" name="phone" id="phone" value={formData.phone} onChange={handleChange} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-orange-300 focus:border-transparent" required aria-required="true" />
                </div>
              </div>
               <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email Address*</label>
                  <input type="email" name="email" id="email" value={formData.email} onChange={handleChange} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-orange-300 focus:border-transparent" required aria-required="true" />
                </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700">Message</label>
                <textarea name="message" id="message" rows={4} value={formData.message} onChange={handleChange} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-orange-300 focus:border-transparent"></textarea>
              </div>
              {error && (
                <div role="alert">
                    <p className="text-red-500 text-sm">{error}</p>
                </div>
              )}
              <div>
                <button type="submit" className="w-full flex justify-center py-3 px-4 border border-transparent rounded-full shadow-sm text-base font-medium text-white bg-orange-500 hover:bg-orange-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500 transition-transform transform hover:scale-105">
                  Submit Inquiry
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};

export default AdmissionsSection;