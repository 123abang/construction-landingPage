
import React, { useEffect, useRef, useState } from 'react';
import { Building2, Users, Award, Clock } from 'lucide-react';

interface StatCardProps {
  icon: React.ElementType;
  value: number;
  label: string;
  suffix?: string;
  delay?: number;
}

const StatCard = ({ icon: Icon, value, label, suffix = '', delay = 0 }: StatCardProps) => {
  const [count, setCount] = useState(0);
  const counterRef = useRef<HTMLDivElement>(null);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting && !hasAnimated) {
          setTimeout(() => {
            let startTime: number;
            const duration = 2000; // 2 seconds animation
            
            const animate = (timestamp: number) => {
              if (!startTime) startTime = timestamp;
              const progress = (timestamp - startTime) / duration;
              
              if (progress < 1) {
                const currentCount = Math.floor(progress * value);
                setCount(currentCount);
                requestAnimationFrame(animate);
              } else {
                setCount(value);
                setHasAnimated(true);
              }
            };
            
            requestAnimationFrame(animate);
          }, delay);
        }
      },
      { threshold: 0.1 }
    );
    
    if (counterRef.current) {
      observer.observe(counterRef.current);
    }
    
    return () => {
      if (counterRef.current) {
        observer.unobserve(counterRef.current);
      }
    };
  }, [value, delay, hasAnimated]);

  return (
    <div 
      ref={counterRef}
      className="flex flex-col items-center p-6 bg-white rounded-lg shadow-md"
    >
      <div className="bg-construction-orange bg-opacity-10 p-4 rounded-full mb-4">
        <Icon className="h-8 w-8 text-construction-orange" />
      </div>
      <div className="text-4xl font-bold text-construction-blue mb-2">
        {count}{suffix}
      </div>
      <div className="text-gray-600 text-center">{label}</div>
    </div>
  );
};

const StatsSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  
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
    
    return () => {
      reveal.forEach(item => observer.unobserve(item));
    };
  }, []);

  return (
    <section id="stats" ref={sectionRef} className="py-20 bg-construction-blue text-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 reveal">
          <h2 className="text-3xl md:text-4xl font-bold mb-3">Our Achievements</h2>
          <p className="text-lg opacity-80 max-w-2xl mx-auto">
            Numbers that reflect our commitment to excellence and customer satisfaction
          </p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 reveal">
          <StatCard 
            icon={Building2} 
            value={500} 
            suffix="+" 
            label="Projects Completed" 
            delay={0}
          />
          <StatCard 
            icon={Users} 
            value={350} 
            suffix="+" 
            label="Happy Clients" 
            delay={200}
          />
          <StatCard 
            icon={Award} 
            value={25} 
            suffix="" 
            label="Industry Awards" 
            delay={400}
          />
          <StatCard 
            icon={Clock} 
            value={15} 
            suffix="" 
            label="Years of Experience" 
            delay={600}
          />
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
