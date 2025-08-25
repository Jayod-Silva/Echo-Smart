import React, { useState, useEffect } from 'react';
import Footer from '../components/Footer';
import Navbar from '../components/Navbar';
import {
  Send, MapPin, Mail, Phone, MessageCircle, CheckCircle,
  Shield, Clock, ShieldBan
} from 'lucide-react';
import { supabase } from '../lib/supabase';
import { createNotification } from '../services/notifiacationService';

const Contact: React.FC = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [userEmail, setUserEmail] = useState('');
  const [userId, setUserId] = useState('');
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const checkUser = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        setUserEmail(user.email || '');
        setUserId(user.id || '');
        setIsLoggedIn(true);
      }
    };
    checkUser();
  }, []);

  const quickQuestions = [
    { title: "Route Optimization", question: "How can smart route optimization reduce our operational costs and improve efficiency?" },
    { title: "Analytics & Reporting", question: "What kind of analytics and reporting features are available in your platform?" },
    { title: "Environmental Impact", question: "How does your system help track and reduce our environmental footprint?" },
    { title: "Team Management", question: "What features do you offer for managing waste collection teams and schedules?" },
    { title: "Integration", question: "Can your platform integrate with our existing waste management systems and software?" },
    { title: "Security & Compliance", question: "What security measures and compliance standards does your platform meet?" },
  ];

  const handleQuestionClick = (question: string) => {
    const messageTextarea = document.getElementById('message') as HTMLTextAreaElement;
    if (messageTextarea) {
      messageTextarea.value = question;
      messageTextarea.focus();
      messageTextarea.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!isLoggedIn) {
      alert('Please log in to send a message.');
      return;
    }

    setIsSubmitting(true);

    const nameInput = (document.getElementById('name') as HTMLInputElement).value;
    const messageInput = (document.getElementById('message') as HTMLTextAreaElement).value;

    const { error } = await supabase.from('contact_messages').insert([
      {
        name: nameInput,
        email: userEmail,
        message: messageInput,
      }
    ]);

    if (error) {
      console.error('Error inserting message:', error.message);
      alert('Something went wrong. Please try again.');
      setIsSubmitting(false);
      return;
    }

    try {
      await createNotification({
        user_id: userId,
        type: 'contact_message',
        title: 'Contact Request Submitted',
        message: `Your message "${messageInput.slice(0, 50)}..." has been received and we’ll get back to you shortly.`,
        icon: 'contact',
        timestamp: new Date().toISOString()
      });
    } catch (notificationError) {
      console.error('Failed to create notification:', notificationError);
    }

    setIsSubmitted(true);
    setIsSubmitting(false);

    // Reset form
    (document.getElementById('name') as HTMLInputElement).value = '';
    (document.getElementById('message') as HTMLTextAreaElement).value = '';

    setTimeout(() => setIsSubmitted(false), 3000);
  };

  return (
    <>
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative bg-white pt-24 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>

        <div className="relative max-w-6xl mx-auto px-4 md:px-6 text-center">
          <h1 className="text-3xl sm:text-3xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-gray-900 mb-4 md:mb-6 leading-tight px-2">
            Let's Build a
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-emerald-500">
              Cleaner Future
            </span>
          </h1>
          
          <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-gray-600 max-w-4xl mx-auto mb-8 md:mb-12 leading-relaxed px-4">
            Get in touch with our team to schedule a demo and discover how our smart waste management
            solutions can benefit your city or organization.
          </p>
          
          <div className="flex flex-wrap justify-center gap-4 md:gap-8 text-xs md:text-sm text-gray-600 px-4">
            <div className="flex items-center bg-emerald-100 backdrop-blur-mid p-2 rounded-full border border-emerald-400">
              <Shield className="w-5 h-5 text-emerald-500 mr-2" />
              Real-time Monitoring
            </div>
            <div className="flex items-center bg-emerald-100 backdrop-blur-mid p-2 rounded-full border border-emerald-400">
              <Clock className="w-5 h-5 text-emerald-500 mr-2" />
              24/7 Support
            </div>
          </div>
        </div>
      </section>

      {/* Quick Questions Section */}
      <section className="py-8 md:py-12  bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="text-center mb-6 md:mb-8">
            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-white mb-2 md:mb-3 px-4">
              Have a Specific Question?
            </h2>
            <p className="text-xs sm:text-sm md:text-base text-gray-200 max-w-2xl mx-auto px-4">
              Click on any question below to automatically fill your message. Our experts are ready to provide detailed answers.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4">
            {quickQuestions.map((item, index) => (
              <div
                key={index}
                onClick={() => handleQuestionClick(item.question)}
                className="group bg-emerald-50 rounded-lg md:rounded-xl p-3 md:p-4 shadow-sm hover:shadow-lg transition-all duration-300 border border-gray-200 hover:border-emerald-300 cursor-pointer hover:-translate-y-1"
              >
                <div className="flex items-start space-x-2 md:space-x-3">
                  <div className=" w-2 h-5 md:w-2 md:h-5 bg-emerald-500 rounded-full flex items-center justify-center transition-transform duration-300 shadow-md flex-shrink-0"></div>
                  <div className="flex-1">
                    <h3 className="text-xs md:text-sm font-semibold text-gray-900 mb-1 group-hover:text-emerald-600 transition-colors duration-300 leading-tight">
                      {item.title}
                    </h3>
                    <p className="text-xs text-gray-600 leading-snug line-clamp-2">
                      {item.question}
                    </p>
                  </div>
                </div>
                <div className="mt-2 flex items-center text-emerald-600 text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span>Click to use</span>
                  <Send className="w-3 h-3 ml-1" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-5 gap-8 md:gap-16 items-start">
            
            {/* Contact Information - 2 columns */}
            <div className="lg:col-span-2 space-y-6 md:space-y-8">
              <div>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-3 md:mb-4">
                  Ready to Get Started?
                </h2>
                <p className="text-sm sm:text-base md:text-lg text-gray-600 leading-relaxed mb-6 md:mb-8">
                  Connect with our experts to explore how our intelligent waste management system can revolutionize sustainability in your community or business. Let’s work together to build cleaner, smarter environments.


                </p>
              </div>

              {/* Contact Methods */}
              <div className="space-y-3 md:space-y-4">
                <div className="group bg-white rounded-xl md:rounded-2xl p-4 md:p-6 border border-gray-200 shadow-md hover:shadow-xl hover:border-emerald-300 transition-all duration-300 hover:-translate-y-1">
                  <div className="flex items-center space-x-3 md:space-x-4">
                    <div className="w-10 h-10 md:w-12 md:h-12 bg-emerald-100 rounded-lg md:rounded-xl flex items-center justify-center group-hover:bg-emerald-500 transition-all duration-300 shadow-sm flex-shrink-0">
                      <MapPin className="w-5 h-5 md:w-6 md:h-6 text-emerald-600 group-hover:text-white transition-colors duration-300" />
                    </div>
                    <div>
                      <h3 className="text-sm md:text-base font-semibold text-gray-900">Visit Our Innovation Hub</h3>
                      <p className="text-gray-600 text-xs md:text-sm">No. 36 De Kretser Pl, Colombo 00400</p>
                    </div>
                  </div>
                </div>

                <div className="group bg-white rounded-xl md:rounded-2xl p-4 md:p-6 border border-gray-200 shadow-md hover:shadow-xl hover:border-emerald-300 transition-all duration-300 hover:-translate-y-1">
                  <div className="flex items-center space-x-3 md:space-x-4">
                    <div className="w-10 h-10 md:w-12 md:h-12 bg-emerald-100 rounded-lg md:rounded-xl flex items-center justify-center group-hover:bg-emerald-500 transition-all duration-300 shadow-sm flex-shrink-0">
                      <Mail className="w-5 h-5 md:w-6 md:h-6 text-emerald-600 group-hover:text-white transition-colors duration-300" />
                    </div>
                    <div>
                      <h3 className="text-sm md:text-base font-semibold text-gray-900">Email Us</h3>
                      <p className="text-gray-600 text-xs md:text-sm">info.echosmart@gmail.com</p>
                    </div>
                  </div>
                </div>

                <div className="group bg-white rounded-xl md:rounded-2xl p-4 md:p-6 border border-gray-200 shadow-md hover:shadow-xl hover:border-emerald-300 transition-all duration-300 hover:-translate-y-1">
                  <div className="flex items-center space-x-3 md:space-x-4">
                    <div className="w-10 h-10 md:w-12 md:h-12 bg-emerald-100 rounded-lg md:rounded-xl flex items-center justify-center group-hover:bg-emerald-500 transition-all duration-300 shadow-sm flex-shrink-0">
                      <Phone className="w-5 h-5 md:w-6 md:h-6 text-emerald-600 group-hover:text-white transition-colors duration-300" />
                    </div>
                    <div>
                      <h3 className="text-sm md:text-base font-semibold text-gray-900">Call Us</h3>
                      <p className="text-gray-600 text-xs md:text-sm">+94 076 186 9668</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Stats */}
              <div className="bg-gradient-to-r from-emerald-500 to-emerald-600 rounded-xl md:rounded-2xl p-6 md:p-8 text-white shadow-lg hover:shadow-xl transition-shadow duration-300">
                <h3 className="text-base md:text-lg font-semibold mb-4 md:mb-6">Trusted Worldwide</h3>
                <div className="grid grid-cols-2 gap-4 md:gap-6">
                  <div>
                    <div className="text-2xl md:text-3xl font-bold">500+</div>
                    <div className="text-emerald-100 text-xs md:text-sm">Cities Served</div>
                  </div>
                  <div>
                    <div className="text-2xl md:text-3xl font-bold">40%</div>
                    <div className="text-emerald-100 text-xs md:text-sm">Cost Savings</div>
                  </div>
                  <div>
                    <div className="text-2xl md:text-3xl font-bold">24/7</div>
                    <div className="text-emerald-100 text-xs md:text-sm">Support</div>
                  </div>
                  <div>
                    <div className="text-2xl md:text-3xl font-bold">99.9%</div>
                    <div className="text-emerald-100 text-xs md:text-sm">Uptime</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form - 3 columns */}
            <div className="lg:col-span-3">
              <div className="bg-white rounded-2xl md:rounded-3xl border border-gray-200 p-6 md:p-8 lg:p-12 shadow-2xl hover:shadow-3xl transition-shadow duration-300">
                <div className="text-center mb-8 md:mb-10">
                  <div className="w-12 h-12 md:w-16 md:h-16 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-xl md:rounded-2xl flex items-center justify-center mx-auto mb-4 md:mb-6 shadow-lg">
                    <MessageCircle className="w-6 h-6 md:w-8 md:h-8 text-white" />
                  </div>
                  <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 mb-2 md:mb-3">
                    Contact Us
                  </h3>
                  <p className="text-gray-600 text-sm sm:text-base md:text-lg">
                    See how our platform can transform your waste management operations
                  </p>
                </div>

                {isSubmitted && (
                  <div className="mb-6 md:mb-8 p-3 md:p-4 bg-emerald-50 border border-emerald-200 rounded-xl md:rounded-2xl flex items-center space-x-3 shadow-sm">
                    <CheckCircle className="w-5 h-5 md:w-6 md:h-6 text-emerald-600 flex-shrink-0" />
                    <div>
                      <p className="text-emerald-800 font-medium text-sm md:text-base">Thank you for your interest!</p>
                      <p className="text-emerald-700 text-xs md:text-sm">Our team will contact you within 24 hours to schedule your demo.</p>
                    </div>
                  </div>
                )}

                {!isLoggedIn && (
                  <div className="mb-6 md:mb-8 p-3 md:p-4 bg-amber-50 border border-amber-200 rounded-xl md:rounded-2xl flex items-center space-x-3 shadow-sm">
                    <Shield className="w-5 h-5 md:w-6 md:h-6 text-amber-600 flex-shrink-0" />
                    <div>
                      <p className="text-amber-800 font-medium text-sm md:text-base">Please log in to send a message</p>
                      <p className="text-amber-700 text-xs md:text-sm">You need to be logged in to contact us for security purposes.</p>
                    </div>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4 md:space-y-6">
                  <div className="grid sm:grid-cols-2 gap-4 md:gap-6">
                    <div>
                      <label htmlFor="name" className="block text-xs md:text-sm font-medium text-gray-700 mb-2 md:mb-3">
                        Full Name
                      </label>
                      <input
                        type="text"
                        id="name"
                        placeholder="Your Name"
                        required
                        disabled={!isLoggedIn}
                        className="w-full px-3 md:px-4 py-3 md:py-4 border border-gray-300 rounded-lg md:rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all duration-200 text-gray-900 placeholder-gray-400 shadow-sm focus:shadow-md text-sm md:text-base"
                      />
                    </div>

                    <div>
                      <label htmlFor="email" className="block text-xs md:text-sm font-medium text-gray-700 mb-2 md:mb-3">
                        Email Address
                      </label>
                      <input
                        type="email"
                        id="email"
                        value={userEmail}
                        disabled
                        className="w-full px-3 md:px-4 py-3 md:py-4 border border-gray-300 rounded-lg md:rounded-xl bg-gray-100 text-gray-600 shadow-sm text-sm md:text-base"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-xs md:text-sm font-medium text-gray-700 mb-2 md:mb-3">
                      Tell us about your needs
                    </label>
                    <textarea
                      id="message"
                      placeholder="Write Your Message Here..."
                      rows={4}
                      disabled={!isLoggedIn}
                      className="w-full px-3 md:px-4 py-3 md:py-4 border border-gray-300 rounded-lg md:rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all duration-200 text-gray-900 placeholder-gray-400 resize-none shadow-sm focus:shadow-md text-sm md:text-base"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting || !isLoggedIn}
                    className="w-100 bg-gradient-to-r from-[#11a37f] to-[#159d9d] text-white py-3 md:py-4 px-6 md:px-8 rounded-lg md:rounded-xl font-semibold text-sm md:text-lg hover:from-emerald-700 hover:to-emerald-600 focus:ring-4 focus:ring-emerald-200 transition-all duration-300 flex items-center justify-center space-x-3 disabled:opacity-70 disabled:cursor-not-allowed transform hover:scale-[1.02] active:scale-[0.98] shadow-xl hover:shadow-2xl"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        <span>Sending Request...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-5 h-5" />
                        <span>{isLoggedIn ? 'Submit Request' : 'Please Log In'}</span>
                      </>
                    )}
                  </button>
                </form>

                <div className="mt-6 md:mt-8 pt-4 md:pt-6 border-t border-gray-100 text-center">
                  <p className="flex items-center gap-2 text-xs md:text-sm text-gray-500 mt-2">
                  <ShieldBan className="w-4 h-4 text-emerald-500" />
                  Your information is secure and will only be used to contact you about our services.
                </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default Contact;