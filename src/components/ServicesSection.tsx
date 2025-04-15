
import React, { useEffect, useRef } from 'react';
import { Building, Home, TrendingUp, Hammer, Scale, Truck } from 'lucide-react';
import { Button } from "@/components/ui/button";

// Service card component
const ServiceCard = ({ icon: Icon, title, description }: { icon: any, title: string, description: string }) => (
  <div className="bg-white rounded-lg p-6 shadow-md card-hover">
    <div className="bg-construction-orange bg-opacity-10 p-4 rounded-full inline-block mb-4">
      <Icon className="h-8 w-8 text-construction-orange" />
    </div>
    <h3 className="text-xl font-bold mb-3 text-construction-blue">{title}</h3>
    <p className="text-gray-600 mb-4">{description}</p>
    <Button variant="link" className="text-construction-orange p-0 hover:text-construction-blue hover:no-underline">
      Learn More →
    </Button>
  </div>
);

const ServicesSection = () => {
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

  const services = [
    {
      icon: Building,
      title: "Commercial Construction",
      description: "High-performance buildings for offices, retail, and industrial spaces tailored to your business needs."
    },
    {
      icon: Home,
      title: "Residential Projects",
      description: "Custom homes and renovations that blend aesthetics with functionality for modern living."
    },
    {
      icon: TrendingUp,
      title: "Project Development",
      description: "End-to-end development services from land acquisition to final construction delivery."
    },
    {
      icon: Hammer,
      title: "Renovation & Remodeling",
      description: "Transform existing spaces with modern upgrades while preserving structural integrity."
    },
    {
      icon: Scale,
      title: "Architecture & Design",
      description: "Innovative architectural solutions that balance form, function, and sustainability."
    },
    {
      icon: Truck,
      title: "Infrastructure Works",
      description: "Roads, bridges, and utility systems built to the highest standards of safety and durability."
    }
  ];

  return (
    <section id="services" ref={sectionRef} className="section-padding bg-gray-50 blueprint-bg">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 reveal">
          <h2 className="section-title">Our Expertise</h2>
          <p className="section-subtitle">
            Delivering exceptional construction services with precision and innovation
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 stagger-children reveal">
          {services.map((service, index) => (
            <ServiceCard 
              key={index}
              icon={service.icon}
              title={service.title}
              description={service.description}
            />
          ))}
        </div>
        
        <div className="text-center mt-16 reveal">
          <Button className="btn-primary">View All Services</Button>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
