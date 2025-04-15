
import React, { useEffect } from 'react';
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ServicesSection from "@/components/ServicesSection";
import ProjectsSection from "@/components/ProjectsSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import StatsSection from "@/components/StatsSection";
import QuoteForm from "@/components/QuoteForm";
import Footer from "@/components/Footer";
import CustomCursor from "@/components/CustomCursor";
import QuoteCalculator from "@/components/QuoteCalculator";
import JobListings from "@/components/JobListings";

const Index = () => {
  useEffect(() => {
    const handleScroll = () => {
      const revealElements = document.querySelectorAll('.reveal');
      
      revealElements.forEach((element) => {
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 150;
        
        if (elementTop < window.innerHeight - elementVisible) {
          element.classList.add('active');
        }
      });
    };
    
    window.addEventListener('scroll', handleScroll);
    // Initial check on page load
    handleScroll();
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <CustomCursor />
      <Navbar />
      <HeroSection />
      <ServicesSection />
      
      {/* Quote Calculator Section */}
      <section className="section-padding bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 reveal">
            <h2 className="section-title">Get an Estimate</h2>
            <p className="section-subtitle">
              Use our interactive calculator to get a rough estimate for your construction project
            </p>
          </div>
          <div className="max-w-4xl mx-auto reveal">
            <QuoteCalculator />
          </div>
        </div>
      </section>
      
      <StatsSection />
      <ProjectsSection />
      <TestimonialsSection />
      
      {/* Careers Section with Job Listings */}
      <section id="careers" className="section-padding">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 reveal">
            <h2 className="section-title">Join Our Team</h2>
            <p className="section-subtitle">
              Explore career opportunities with a company that values innovation, quality, and its people
            </p>
          </div>
          <div className="max-w-5xl mx-auto reveal">
            <JobListings />
          </div>
        </div>
      </section>
      
      {/* Contact Section */}
      <section id="contact" className="section-padding">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 reveal">
            <h2 className="section-title">Get In Touch</h2>
            <p className="section-subtitle">
              Take the first step towards your next successful construction project
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 reveal">
            <div>
              <div className="bg-construction-blue rounded-lg p-8 h-full">
                <h3 className="text-2xl font-bold text-white mb-6">Contact Information</h3>
                <p className="text-white/80 mb-8">
                  Ready to discuss your project? Our team is here to answer any questions and guide you through our process.
                </p>
                
                <div className="space-y-6">
                  <div className="flex items-start text-white">
                    <div className="bg-white/10 p-3 rounded-full mr-4">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-medium text-white/90 mb-1">Phone</h4>
                      <p className="text-white/70">(123) 456-7890</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start text-white">
                    <div className="bg-white/10 p-3 rounded-full mr-4">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-medium text-white/90 mb-1">Email</h4>
                      <p className="text-white/70">info@wowbuilders.com</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start text-white">
                    <div className="bg-white/10 p-3 rounded-full mr-4">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-medium text-white/90 mb-1">Office</h4>
                      <p className="text-white/70">
                        1234 Construction Ave, Suite 500<br />
                        New York, NY 10001
                      </p>
                    </div>
                  </div>
                </div>
                
                <div className="mt-12">
                  <h4 className="font-medium text-white/90 mb-4">Working Hours</h4>
                  <ul className="space-y-2 text-white/70">
                    <li className="flex justify-between">
                      <span>Monday - Friday:</span>
                      <span>8:00 AM - 6:00 PM</span>
                    </li>
                    <li className="flex justify-between">
                      <span>Saturday:</span>
                      <span>9:00 AM - 4:00 PM</span>
                    </li>
                    <li className="flex justify-between">
                      <span>Sunday:</span>
                      <span>Closed</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            
            <div>
              <QuoteForm />
            </div>
          </div>
          
          <div className="mt-16 reveal">
            <div className="w-full h-[400px] rounded-lg overflow-hidden shadow-lg">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d193595.15830869428!2d-74.11976397304903!3d40.69766374874431!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c24fa5d33f083b%3A0xc80b8f06e177fe62!2sNew%20York%2C%20NY%2C%20USA!5e0!3m2!1sen!2s!4v1658956819083!5m2!1sen!2s" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>
        </div>
      </section>
      
      <Footer />
    </div>
  );
};

export default Index;
