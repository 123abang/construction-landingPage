
import React, { useEffect, useRef, useState } from 'react';
import { Button } from "@/components/ui/button";
import { 
  ChevronDown, 
  Clock, 
  Award, 
  Users, 
  ArrowRight, 
  Calendar, 
  CheckCircle 
} from 'lucide-react';

const HeroSection = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    
    const handleScroll = () => {
      if (!heroRef.current || !textRef.current) return;
      const scrollPosition = window.scrollY;
      const parallaxValue = scrollPosition * 0.4;
      
      // Apply parallax effect to the hero background
      heroRef.current.style.backgroundPositionY = `${-parallaxValue}px`;
      
      // Apply subtle float effect to the text
      if (scrollPosition < 500) {
        textRef.current.style.transform = `translateY(${scrollPosition * 0.1}px)`;
        textRef.current.style.opacity = `${1 - (scrollPosition * 0.002)}`;
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section 
      id="home" 
      ref={heroRef} 
      className="relative h-screen flex items-center justify-center bg-cover bg-center"
      style={{ 
        backgroundImage: 'linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.7)), url(https://images.unsplash.com/photo-1487958449943-2429e8be8625?q=80&w=2070&auto=format&fit=crop)' 
      }}
    >
      <div className="absolute inset-0 bg-construction-blue bg-opacity-20"></div>
      
      <div 
        ref={textRef} 
        className="container mx-auto px-4 text-center text-white z-10"
      >
        <h1 
          className={`text-4xl md:text-6xl font-extrabold mb-6 transition-all duration-1000 ${
            isMounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-[-20px]'
          }`}
        >
          Building Tomorrow's <span className="text-construction-orange">Landmarks</span> Today
        </h1>
        
        <p 
          className={`text-xl md:text-2xl max-w-2xl mx-auto mb-8 transition-all duration-1000 delay-300 ${
            isMounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-[20px]'
          }`}
        >
          Turning visions into reality with precision engineering and architectural excellence
        </p>
        
        <div 
          className={`flex flex-col sm:flex-row justify-center gap-4 mb-12 transition-all duration-1000 delay-500 ${
            isMounted ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
          }`}
        >
          <Button className="btn-primary text-lg px-8 py-6 group">
            Get Free Consultation
            <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
          </Button>
          
          <Button variant="outline" className="border-white text-white hover:bg-white hover:text-construction-blue text-lg px-8 py-6">
            View Our Projects
          </Button>
        </div>
        
        <div 
          className={`flex flex-wrap justify-center gap-8 mt-8 transition-all duration-1000 delay-700 ${
            isMounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-[20px]'
          }`}
        >
          <div className="flex items-center gap-2 group">
            <div className="p-2 rounded-full bg-white/10 group-hover:bg-construction-orange transition-colors duration-300">
              <Award className="text-construction-orange group-hover:text-white h-6 w-6 transition-colors duration-300" />
            </div>
            <span className="text-lg">Award Winning</span>
          </div>
          
          <div className="flex items-center gap-2 group">
            <div className="p-2 rounded-full bg-white/10 group-hover:bg-construction-orange transition-colors duration-300">
              <Clock className="text-construction-orange group-hover:text-white h-6 w-6 transition-colors duration-300" />
            </div>
            <span className="text-lg">15+ Years Experience</span>
          </div>
          
          <div className="flex items-center gap-2 group">
            <div className="p-2 rounded-full bg-white/10 group-hover:bg-construction-orange transition-colors duration-300">
              <Users className="text-construction-orange group-hover:text-white h-6 w-6 transition-colors duration-300" />
            </div>
            <span className="text-lg">500+ Happy Clients</span>
          </div>
          
          <div className="flex items-center gap-2 group">
            <div className="p-2 rounded-full bg-white/10 group-hover:bg-construction-orange transition-colors duration-300">
              <Calendar className="text-construction-orange group-hover:text-white h-6 w-6 transition-colors duration-300" />
            </div>
            <span className="text-lg">On-Time Delivery</span>
          </div>
          
          <div className="flex items-center gap-2 group">
            <div className="p-2 rounded-full bg-white/10 group-hover:bg-construction-orange transition-colors duration-300">
              <CheckCircle className="text-construction-orange group-hover:text-white h-6 w-6 transition-colors duration-300" />
            </div>
            <span className="text-lg">Quality Assured</span>
          </div>
        </div>
      </div>
      
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <a href="#services" className="text-white hover:text-construction-orange transition-colors">
          <ChevronDown className="h-10 w-10" />
        </a>
      </div>

      {/* Floating particles for visual interest */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, index) => (
          <div
            key={index}
            className="absolute rounded-full bg-white/10"
            style={{
              width: `${Math.random() * 20 + 5}px`,
              height: `${Math.random() * 20 + 5}px`,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              opacity: Math.random() * 0.5 + 0.1,
              animation: `float ${Math.random() * 15 + 10}s linear infinite`
            }}
          ></div>
        ))}
      </div>
    </section>
  );
};

export default HeroSection;
