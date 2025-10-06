import React, { useState } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
      });
    }, 3000);
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Animated Background Pattern */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-slate-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse delay-1000"></div>
      </div>

      {/* Hero Section with Modern Gradient */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900"></div>
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.3),transparent_50%)]"></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-6 py-32 text-center">
          <div className="inline-block mb-4 px-4 py-2 bg-blue-500/10 backdrop-blur-sm border border-blue-500/20 rounded-full">
            <span className="text-blue-400 text-sm font-semibold">Let's Connect</span>
          </div>
          <h1 className="text-6xl md:text-7xl font-bold text-white mb-6 leading-tight">
            Get In <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-blue-600">Touch</span>
          </h1>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Transform your real estate dreams into reality. Our expert team is here to guide you every step of the way.
          </p>
        </div>
      </div>

      {/* Contact Cards with Glass Morphism */}
      <div className="max-w-7xl mx-auto px-6 -mt-20 relative z-10 mb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Location Card */}
          <div className="group bg-white/80 backdrop-blur-lg rounded-2xl shadow-xl p-6 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 border border-slate-200/50">
            <div className="bg-gradient-to-br from-blue-500 to-blue-600 w-16 h-16 rounded-2xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300 shadow-lg">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
              </svg>
            </div>
            <h3 className="font-bold text-slate-800 mb-3 text-lg">Visit Us</h3>
            <p className="text-slate-600 text-sm leading-relaxed">123 Real Estate Avenue<br />San Francisco, CA 94102</p>
          </div>

          {/* Phone Card */}
          <div className="group bg-white/80 backdrop-blur-lg rounded-2xl shadow-xl p-6 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 border border-slate-200/50">
            <div className="bg-gradient-to-br from-emerald-500 to-emerald-600 w-16 h-16 rounded-2xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300 shadow-lg">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>
              </svg>
            </div>
            <h3 className="font-bold text-slate-800 mb-3 text-lg">Call Us</h3>
            <p className="text-slate-600 text-sm leading-relaxed">+1 (555) 123-4567<br />Mon - Fri: 9AM - 6PM</p>
          </div>

          {/* Email Card */}
          <div className="group bg-white/80 backdrop-blur-lg rounded-2xl shadow-xl p-6 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 border border-slate-200/50">
            <div className="bg-gradient-to-br from-purple-500 to-purple-600 w-16 h-16 rounded-2xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300 shadow-lg">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
              </svg>
            </div>
            <h3 className="font-bold text-slate-800 mb-3 text-lg">Email Us</h3>
            <p className="text-slate-600 text-sm leading-relaxed">info@estate.com<br />support@estate.com</p>
          </div>

          {/* Hours Card */}
          <div className="group bg-white/80 backdrop-blur-lg rounded-2xl shadow-xl p-6 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 border border-slate-200/50">
            <div className="bg-gradient-to-br from-amber-500 to-amber-600 w-16 h-16 rounded-2xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300 shadow-lg">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
              </svg>
            </div>
            <h3 className="font-bold text-slate-800 mb-3 text-lg">Working Hours</h3>
            <p className="text-slate-600 text-sm leading-relaxed">Mon - Fri: 9AM - 6PM<br />Sat: 10AM - 4PM</p>
          </div>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="max-w-7xl mx-auto px-6 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Contact Form - Takes 3 columns */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 border border-slate-200/50">
              <div className="mb-10">
                <div className="inline-block mb-4 px-4 py-2 bg-blue-50 rounded-full">
                  <span className="text-blue-600 text-sm font-semibold">Send Message</span>
                </div>
                <h2 className="text-4xl font-bold text-slate-900 mb-4">
                  Let's Start A <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-blue-700">Conversation</span>
                </h2>
                <p className="text-slate-600 text-lg">
                  Fill out the form below and our team will reach out within 24 hours.
                </p>
              </div>

              {submitted && (
                <div className="mb-8 bg-gradient-to-r from-emerald-50 to-emerald-100 border-l-4 border-emerald-500 rounded-xl p-5 flex items-center gap-4 animate-pulse">
                  <div className="bg-emerald-500 rounded-full p-2">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"/>
                    </svg>
                  </div>
                  <div>
                    <p className="text-emerald-800 font-bold">Success!</p>
                    <p className="text-emerald-700 text-sm">Your message has been sent successfully</p>
                  </div>
                </div>
              )}

              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="group">
                    <label className="block text-slate-700 font-bold mb-3 text-sm">Full Name *</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-5 py-4 rounded-xl border-2 border-slate-200 focus:border-blue-500 focus:outline-none transition-all bg-slate-50 group-hover:bg-white"
                      placeholder="John Doe"
                    />
                  </div>
                  <div className="group">
                    <label className="block text-slate-700 font-bold mb-3 text-sm">Email Address *</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-5 py-4 rounded-xl border-2 border-slate-200 focus:border-blue-500 focus:outline-none transition-all bg-slate-50 group-hover:bg-white"
                      placeholder="john@example.com"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="group">
                    <label className="block text-slate-700 font-bold mb-3 text-sm">Phone Number</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-5 py-4 rounded-xl border-2 border-slate-200 focus:border-blue-500 focus:outline-none transition-all bg-slate-50 group-hover:bg-white"
                      placeholder="+1 (555) 123-4567"
                    />
                  </div>
                  <div className="group">
                    <label className="block text-slate-700 font-bold mb-3 text-sm">Subject *</label>
                    <div className="relative">
                      <select
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        required
                        className="w-full px-5 py-4 rounded-xl border-2 border-slate-200 focus:border-blue-500 focus:outline-none transition-all appearance-none bg-slate-50 group-hover:bg-white"
                      >
                        <option value="">Choose a topic</option>
                        <option value="buying">🏡 Buying Property</option>
                        <option value="selling">💰 Selling Property</option>
                        <option value="consultation">💼 Consultation</option>
                        <option value="other">📋 Other Inquiry</option>
                      </select>
                      <svg className="absolute right-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"/>
                      </svg>
                    </div>
                  </div>
                </div>

                <div className="group">
                  <label className="block text-slate-700 font-bold mb-3 text-sm">Your Message *</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows="6"
                    className="w-full px-5 py-4 rounded-xl border-2 border-slate-200 focus:border-blue-500 focus:outline-none transition-all resize-none bg-slate-50 group-hover:bg-white"
                    placeholder="Tell us about your real estate needs and goals..."
                  ></textarea>
                </div>

                <button
                  onClick={handleSubmit}
                  type="button"
                  className="w-full bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-bold py-5 px-8 rounded-xl transition-all duration-300 flex items-center justify-center gap-3 shadow-xl hover:shadow-2xl hover:scale-105 group"
                >
                  <span className="text-lg">Send Message</span>
                  <svg className="w-6 h-6 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"/>
                  </svg>
                </button>
              </div>
            </div>
          </div>

          {/* Side Content - Takes 2 columns */}
          <div className="lg:col-span-2 space-y-8">
            {/* Map Card */}
            <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-200/50">
              <div className="h-64 bg-gradient-to-br from-slate-100 to-slate-200 relative overflow-hidden">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.086489879539!2d-122.41941708468194!3d37.77492797975903!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8085809c6c8f4459%3A0xb10ed6d9b5050fa5!2sSan%20Francisco%2C%20CA%2C%20USA!5e0!3m2!1sen!2s!4v1635174737264!5m2!1sen!2s"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  loading="lazy"
                  title="Office Location"
                  className="absolute inset-0"
                ></iframe>
              </div>
              <div className="p-6">
                <h3 className="font-bold text-slate-800 text-lg mb-2">Find Us Here</h3>
                <p className="text-slate-600 text-sm">123 Real Estate Avenue, San Francisco</p>
              </div>
            </div>

            {/* Why Choose Us Card */}
            <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 rounded-3xl shadow-2xl p-8 text-white relative overflow-hidden">
              <div className="absolute top-0 right-0 w-40 h-40 bg-blue-500 rounded-full filter blur-3xl opacity-20"></div>
              <div className="relative">
                <h3 className="text-2xl font-bold mb-6">Why Choose <span className="text-blue-400">Estate</span>?</h3>
                <div className="space-y-5">
                  <div className="flex items-start gap-4 group">
                    <div className="bg-blue-500/20 rounded-lg p-2 group-hover:bg-blue-500 transition-colors">
                      <svg className="w-5 h-5 text-blue-400 group-hover:text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                      </svg>
                    </div>
                    <div className="flex-1">
                      <h4 className="font-bold mb-1 text-base">10+ Years Excellence</h4>
                      <p className="text-slate-400 text-sm">Proven track record with 12+ completed projects</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4 group">
                    <div className="bg-blue-500/20 rounded-lg p-2 group-hover:bg-blue-500 transition-colors">
                      <svg className="w-5 h-5 text-blue-400 group-hover:text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                      </svg>
                    </div>
                    <div className="flex-1">
                      <h4 className="font-bold mb-1 text-base">Expert Team</h4>
                      <p className="text-slate-400 text-sm">Professional agents dedicated to your success</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4 group">
                    <div className="bg-blue-500/20 rounded-lg p-2 group-hover:bg-blue-500 transition-colors">
                      <svg className="w-5 h-5 text-blue-400 group-hover:text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                      </svg>
                    </div>
                    <div className="flex-1">
                      <h4 className="font-bold mb-1 text-base">Best Market Prices</h4>
                      <p className="text-slate-400 text-sm">Competitive rates and transparent pricing</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4 group">
                    <div className="bg-blue-500/20 rounded-lg p-2 group-hover:bg-blue-500 transition-colors">
                      <svg className="w-5 h-5 text-blue-400 group-hover:text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                      </svg>
                    </div>
                    <div className="flex-1">
                      <h4 className="font-bold mb-1 text-base">24/7 Support</h4>
                      <p className="text-slate-400 text-sm">Always here when you need us most</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white rounded-2xl shadow-lg p-6 text-center hover:shadow-xl transition-shadow">
                <div className="text-4xl font-bold text-blue-600 mb-2">10+</div>
                <div className="text-slate-600 text-sm font-medium">Years</div>
              </div>
              <div className="bg-white rounded-2xl shadow-lg p-6 text-center hover:shadow-xl transition-shadow">
                <div className="text-4xl font-bold text-blue-600 mb-2">25+</div>
                <div className="text-slate-600 text-sm font-medium">Projects</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="relative overflow-hidden bg-gradient-to-br from-blue-600 via-blue-500 to-blue-600 py-20">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-white rounded-full filter blur-3xl"></div>
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-white rounded-full filter blur-3xl"></div>
        </div>
        <div className="relative max-w-4xl mx-auto text-center px-6">
          <div className="inline-block mb-4 px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full">
            <span className="text-white text-sm font-semibold">Limited Time Offer</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to Find Your Dream Home?
          </h2>
          <p className="text-xl text-blue-100 mb-10 leading-relaxed">
            Schedule a free consultation with our expert team and get personalized guidance for your real estate journey.
          </p>
          <button className="bg-white text-blue-600 hover:bg-slate-50 font-bold py-5 px-12 rounded-xl transition-all duration-300 shadow-2xl hover:shadow-3xl hover:scale-105 inline-flex items-center gap-3 group">
            <span className="text-lg">Schedule Free Consultation</span>
            <svg className="w-6 h-6 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"/>
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}