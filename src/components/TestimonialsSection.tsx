
import React, { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: "Michael Johnson",
    role: "CEO, Tech Innovations Inc.",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
    quote: "Working with the team at WOW Builders transformed our vision into reality. Their attention to detail and commitment to quality exceeded our expectations.",
    rating: 5
  },
  {
    id: 2,
    name: "Sarah Williams",
    role: "Project Manager, Urban Development",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
    quote: "The level of professionalism and expertise demonstrated by WOW Builders was exceptional. They delivered our complex project on time and within budget.",
    rating: 5
  },
  {
    id: 3,
    name: "David Chen",
    role: "Property Developer",
    image: "https://randomuser.me/api/portraits/men/62.jpg",
    quote: "As a developer who's worked with many construction firms, I can confidently say that WOW Builders stands out for their commitment to excellence and innovative solutions.",
    rating: 4
  },
  {
    id: 4,
    name: "Emily Rodriguez",
    role: "Homeowner",
    image: "https://randomuser.me/api/portraits/women/29.jpg",
    quote: "Our home renovation project was handled with incredible care. The team was respectful, communicative, and delivered stunning results that transformed our living space.",
    rating: 5
  }
];

// Star rating component
const StarRating = ({ rating }: { rating: number }) => {
  return (
    <div className="flex gap-1">
      {[...Array(5)].map((_, i) => (
        <Star
          key={i}
          className={`h-5 w-5 ${
            i < rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'
          }`}
        />
      ))}
    </div>
  );
};

// Testimonial card component
const TestimonialCard = ({ testimonial }: { testimonial: any }) => (
  <div className="bg-white rounded-lg shadow-md p-8 flex flex-col h-full">
    <StarRating rating={testimonial.rating} />
    <blockquote className="mt-4 mb-6 text-gray-600 italic flex-grow">
      "{testimonial.quote}"
    </blockquote>
    <div className="flex items-center">
      <img 
        src={testimonial.image} 
        alt={testimonial.name} 
        className="w-14 h-14 rounded-full object-cover mr-4"
      />
      <div>
        <p className="font-semibold text-construction-blue">{testimonial.name}</p>
        <p className="text-sm text-gray-500">{testimonial.role}</p>
      </div>
    </div>
  </div>
);

const TestimonialsSection = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const carouselRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  
  const totalTestimonials = testimonials.length;
  const displayCount = window.innerWidth >= 1024 ? 3 : window.innerWidth >= 768 ? 2 : 1;
  const maxIndex = totalTestimonials - displayCount;
  
  const nextTestimonial = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentTestimonial(prev => Math.min(prev + 1, maxIndex));
    setTimeout(() => setIsAnimating(false), 500);
  };
  
  const prevTestimonial = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentTestimonial(prev => Math.max(prev - 1, 0));
    setTimeout(() => setIsAnimating(false), 500);
  };
  
  useEffect(() => {
    if (carouselRef.current) {
      const slideWidth = carouselRef.current.clientWidth / displayCount;
      carouselRef.current.style.transform = `translateX(-${currentTestimonial * slideWidth}px)`;
    }
  }, [currentTestimonial, displayCount]);
  
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('active');
          }
        });
      },
      { threshold: 0.1 }
    );
    
    const reveal = document.querySelectorAll('.reveal');
    reveal.forEach(item => observer.observe(item));
    
    // Auto-scroll through testimonials
    const intervalId = setInterval(() => {
      if (currentTestimonial < maxIndex) {
        nextTestimonial();
      } else {
        setCurrentTestimonial(0);
      }
    }, 5000);
    
    return () => {
      reveal.forEach(item => observer.unobserve(item));
      clearInterval(intervalId);
    };
  }, [currentTestimonial, maxIndex]);

  return (
    <section id="testimonials" ref={sectionRef} className="section-padding bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 reveal">
          <h2 className="section-title">Client Testimonials</h2>
          <p className="section-subtitle">
            Hear what our satisfied clients have to say about their experience with WOW Builders
          </p>
        </div>
        
        <div className="relative reveal">
          <div className="overflow-hidden">
            <div 
              ref={carouselRef}
              className="flex transition-transform duration-500 ease-out"
              style={{ 
                width: `${totalTestimonials * 100 / displayCount}%`,
              }}
            >
              {testimonials.map((testimonial) => (
                <div 
                  key={testimonial.id} 
                  className="px-4"
                  style={{ width: `${100 / totalTestimonials}%` }}
                >
                  <TestimonialCard testimonial={testimonial} />
                </div>
              ))}
            </div>
          </div>
          
          {/* Navigation buttons */}
          <button 
            className={`absolute top-1/2 left-0 transform -translate-y-1/2 -translate-x-4 bg-white rounded-full p-2 shadow-md z-10 ${
              currentTestimonial === 0 ? 'opacity-50 cursor-not-allowed' : 'hover:bg-gray-100'
            }`}
            onClick={prevTestimonial}
            disabled={currentTestimonial === 0}
          >
            <ChevronLeft className="h-6 w-6 text-construction-blue" />
          </button>
          <button 
            className={`absolute top-1/2 right-0 transform -translate-y-1/2 translate-x-4 bg-white rounded-full p-2 shadow-md z-10 ${
              currentTestimonial === maxIndex ? 'opacity-50 cursor-not-allowed' : 'hover:bg-gray-100'
            }`}
            onClick={nextTestimonial}
            disabled={currentTestimonial === maxIndex}
          >
            <ChevronRight className="h-6 w-6 text-construction-blue" />
          </button>
          
          {/* Dots indicator */}
          <div className="flex justify-center mt-8 gap-2">
            {[...Array(maxIndex + 1)].map((_, index) => (
              <button
                key={index}
                className={`h-2 rounded-full transition-all ${
                  currentTestimonial === index ? 'w-8 bg-construction-orange' : 'w-2 bg-gray-300'
                }`}
                onClick={() => setCurrentTestimonial(index)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
