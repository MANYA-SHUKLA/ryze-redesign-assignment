'use client';

import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { useState } from 'react';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    monthlySpend: '',
    message: '',
    selectedTime: '',
  });
  const [showSuccessPopup, setShowSuccessPopup] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Frontend-only submission - just show success popup
    console.log('Form submitted:', formData);
    if (formData.selectedTime) {
      console.log('Selected time slot:', formData.selectedTime);
    }
    setShowSuccessPopup(true);
    // Reset form
    setFormData({
      name: '',
      email: '',
      company: '',
      monthlySpend: '',
      message: '',
      selectedTime: '',
    });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const closePopup = () => {
    setShowSuccessPopup(false);
  };

  return (
    <>
      <Header />
      <main>
        {/* Hero Section */}
        <section className="relative pt-32 pb-16 lg:pt-40 lg:pb-24 bg-gradient-to-br from-indigo-50 via-white to-purple-50 overflow-hidden">
          {/* Background decoration */}
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob"></div>
            <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-indigo-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob animation-delay-2000"></div>
          </div>

          <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="max-w-4xl mx-auto text-center">
              <div className="inline-flex items-center px-4 py-2 rounded-full bg-indigo-100 text-indigo-700 text-sm font-semibold mb-8">
                <span className="w-2 h-2 bg-indigo-600 rounded-full mr-2 animate-pulse"></span>
                Book a Demo
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
                See Ryze Optimize Your Ads
                <span className="block bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                  — Live
                </span>
              </h1>
              <p className="text-xl sm:text-2xl text-gray-700 mb-8 max-w-2xl mx-auto font-medium">
                Book a personalized demo and see:
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto">
                <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 shadow-sm">
                  <div className="text-3xl mb-3">💸</div>
                  <div className="text-sm font-semibold text-gray-900">Where you&apos;re losing money</div>
                </div>
                <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 shadow-sm">
                  <div className="text-3xl mb-3">⚡</div>
                  <div className="text-sm font-semibold text-gray-900">What Ryze would change today</div>
                </div>
                <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 shadow-sm">
                  <div className="text-3xl mb-3">📈</div>
                  <div className="text-sm font-semibold text-gray-900">How much ROI you can recover</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* What Happens Next Section */}
        <section className="py-20 lg:py-32 bg-white relative overflow-hidden">
          {/* Background decoration */}
          <div className="absolute inset-0">
            <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-50 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-50 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
          </div>

          <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
                  What Happens Next
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
                {[
                  {
                    step: '01',
                    title: 'You connect your ad account',
                    description: '(read-only)',
                    icon: '🔗',
                  },
                  {
                    step: '02',
                    title: 'Ryze runs a full audit',
                    description: 'AI analyzes your campaigns',
                    icon: '🔍',
                  },
                  {
                    step: '03',
                    title: 'We walk you through real findings',
                    description: 'See exactly what needs fixing',
                    icon: '📊',
                  },
                ].map((item, index) => (
                  <div
                    key={index}
                    className="bg-gradient-to-br from-white to-gray-50 rounded-2xl p-8 border border-gray-100 hover:border-indigo-200 hover:shadow-xl transition-all"
                  >
                    <div className="w-16 h-16 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-xl flex items-center justify-center text-white font-bold text-xl mb-6 shadow-lg">
                      {item.step}
                    </div>
                    <div className="text-4xl mb-4">{item.icon}</div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h3>
                    <p className="text-gray-600 text-sm">{item.description}</p>
                  </div>
                ))}
              </div>

              <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-2xl p-8 border border-indigo-100 text-center">
                <p className="text-xl text-gray-900 font-semibold">
                  No sales pressure. Just clarity.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Trust Signals Section */}
        <section className="py-20 lg:py-32 bg-white relative overflow-hidden">
          {/* Background decoration */}
          <div className="absolute inset-0">
            <div className="absolute top-0 right-0 w-96 h-96 bg-green-50 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-indigo-50 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
          </div>

          <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="max-w-5xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
                  Trusted by Industry Leaders
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
                {[
                  {
                    icon: '👥',
                    number: '230+',
                    label: 'Active Customers',
                    description: 'Businesses optimizing with Ryze',
                  },
                  {
                    icon: '💰',
                    number: '$10M+',
                    label: 'Ad Budget Managed',
                    description: 'Across all platforms',
                  },
                  {
                    icon: '⭐',
                    number: '4.9/5',
                    label: 'Average Rating',
                    description: 'From verified customers',
                  },
                ].map((stat, index) => (
                  <div
                    key={index}
                    className="bg-gradient-to-br from-white to-gray-50 rounded-2xl p-8 border border-gray-100 hover:border-indigo-200 hover:shadow-xl transition-all text-center"
                  >
                    <div className="text-5xl mb-4">{stat.icon}</div>
                    <div className="text-4xl font-bold text-indigo-600 mb-2">{stat.number}</div>
                    <div className="text-lg font-semibold text-gray-900 mb-1">{stat.label}</div>
                    <div className="text-sm text-gray-600">{stat.description}</div>
                  </div>
                ))}
              </div>

              {/* Testimonial */}
              <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-2xl p-8 border border-indigo-100">
                <div className="flex items-start">
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-full flex items-center justify-center text-white text-2xl font-bold">
                      S
                    </div>
                  </div>
                  <div className="ml-6 flex-1">
                    <div className="flex items-center mb-2">
                      {[...Array(5)].map((_, i) => (
                        <svg
                          key={i}
                          className="w-5 h-5 text-yellow-400"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.137a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.137a1 1 0 00-1.175 0l-2.8 2.137c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                    </div>
                    <p className="text-gray-700 italic mb-4">
                      &ldquo;Ryze found issues in 10 minutes that took us months to identify. Our ROAS jumped 63% after switching.&rdquo;
                    </p>
                    <div className="text-sm">
                      <div className="font-semibold text-gray-900">Sarah Chen</div>
                      <div className="text-gray-600">Performance Marketing Lead</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Calendar & Booking Section */}
        <section className="py-20 lg:py-32 bg-gradient-to-br from-gray-50 to-indigo-50 relative overflow-hidden">
          {/* Background decoration */}
          <div className="absolute inset-0">
            <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-100 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-100 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
          </div>

          <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="max-w-6xl mx-auto">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                {/* Calendar Widget */}
                <div className="bg-white rounded-2xl p-8 border border-gray-100 shadow-xl">
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">Select a Time</h2>
                  <div className="bg-gradient-to-br from-gray-50 to-indigo-50 rounded-xl p-6 border border-gray-200">
                    <div className="text-center mb-6">
                      <p className="text-gray-600 mb-4">Choose a date and time that works for you</p>
                      <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-xl mb-4">
                        <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                      </div>
                    </div>
                    <div className="space-y-3">
                      {['Monday, Jan 15 - 2:00 PM', 'Tuesday, Jan 16 - 10:00 AM', 'Wednesday, Jan 17 - 3:00 PM', 'Thursday, Jan 18 - 11:00 AM'].map((time, index) => (
                        <button
                          key={index}
                          type="button"
                          onClick={() => setFormData({ ...formData, selectedTime: time })}
                          className={`w-full px-4 py-3 bg-white border-2 rounded-lg transition-all text-left ${
                            formData.selectedTime === time
                              ? 'border-indigo-600 bg-indigo-100'
                              : 'border-gray-200 hover:border-indigo-500 hover:bg-indigo-50'
                          }`}
                        >
                          <div className="font-semibold text-gray-900">{time}</div>
                          <div className="text-sm text-gray-600">
                            {formData.selectedTime === time ? 'Selected' : 'Available'}
                          </div>
                        </button>
                      ))}
                    </div>
                    <p className="text-center text-sm text-gray-500 mt-6">
                      Or fill out the form and we&apos;ll find a time that works
                    </p>
                  </div>
                </div>

                {/* Contact Form */}
                <div className="bg-white rounded-2xl p-8 lg:p-12 border border-gray-100 shadow-xl">
                  <h2 className="text-3xl font-bold text-black mb-6 text-center">Book Your Demo</h2>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2">
                        Full Name
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all text-black"
                        placeholder="Manya Shukla"
                      />
                    </div>

                    <div>
                      <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
                        Email Address
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all text-black"
                        placeholder="shuklamanya99@gmail.com"
                      />
                    </div>

                    <div>
                      <label htmlFor="company" className="block text-sm font-semibold text-gray-700 mb-2">
                        Address
                      </label>
                      <input
                        type="text"
                        id="company"
                        name="company"
                        value={formData.company}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all text-black"
                        placeholder="NEW delhi"
                      />
                    </div>

                    <div>
                      <label htmlFor="monthlySpend" className="block text-sm font-semibold text-gray-700 mb-2">
                        Monthly Ad Spend
                      </label>
                      <select
                        id="monthlySpend"
                        name="monthlySpend"
                        value={formData.monthlySpend}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all bg-white text-black"
                      >
                        <option value="">Select range</option>
                        <option value="0-10k">$0 - $10K</option>
                        <option value="10k-50k">$10K - $50K</option>
                        <option value="50k-100k">$50K - $100K</option>
                        <option value="100k+">$100K+</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="message" className="block text-sm font-semibold text-gray-700 mb-2">
                        Message (Optional)
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        rows={4}
                        value={formData.message}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all resize-none text-black"
                        placeholder="Made by Manya Shukla - shuklamanya99@gmail.com, Address: NEW delhi"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full px-6 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg font-bold text-lg hover:from-indigo-700 hover:to-purple-700 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
                    >
                      👉 Book My Demo
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Success Popup Modal */}
        {showSuccessPopup && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
            <div className="bg-white rounded-2xl p-8 max-w-md w-full shadow-2xl transform transition-all">
              <div className="text-center">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg className="w-10 h-10 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Submitted Successfully!</h3>
                <p className="text-gray-600 mb-8">
                  Thank you for booking a demo. We&apos;ll be in touch soon to schedule your personalized walkthrough.
                </p>
                <button
                  onClick={closePopup}
                  className="w-full px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg font-semibold hover:from-indigo-700 hover:to-purple-700 transition-all shadow-lg hover:shadow-xl"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
      <Footer />
    </>
  );
}

