
import React, { useEffect, useState, useRef } from 'react';
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  ChevronLeft, 
  ChevronRight, 
  Calendar, 
  MapPin, 
  Users, 
  Home, 
  Building, 
  PenTool, 
  Landmark,
  SquareStack,
  Workflow
} from "lucide-react";

// Extended project data
const projectsData = [
  {
    id: 1,
    title: "Modern Office Complex",
    category: "commercial",
    image: "https://images.unsplash.com/photo-1460574283810-2aab119d8511?w=800&auto=format&fit=crop",
    description: "A state-of-the-art office building with sustainable design elements and collaborative spaces.",
    client: "TechVision Enterprises",
    location: "New York, NY",
    year: "2023",
    size: "45,000 sq ft",
    services: ["Architecture", "Construction", "Interior Design"],
    awards: ["Best Commercial Design 2023", "Green Building Excellence"]
  },
  {
    id: 2,
    title: "Luxury Residential Tower",
    category: "residential",
    image: "https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=800&auto=format&fit=crop",
    description: "Premium urban living spaces with panoramic views and high-end amenities for modern lifestyles.",
    client: "Metropolitan Living",
    location: "Chicago, IL",
    year: "2022",
    size: "32,000 sq ft",
    services: ["Architecture", "Construction", "Landscaping"],
    awards: ["Urban Design Award 2022"]
  },
  {
    id: 3,
    title: "Shopping Mall Renovation",
    category: "renovation",
    image: "https://images.unsplash.com/photo-1496307653780-42ee777d4833?w=800&auto=format&fit=crop",
    description: "Complete overhaul of an existing retail space to create a contemporary shopping experience.",
    client: "Retail Partners Group",
    location: "Los Angeles, CA",
    year: "2023",
    size: "120,000 sq ft",
    services: ["Renovation", "Interior Design", "Project Management"],
    awards: ["Retail Innovation Award"]
  },
  {
    id: 4,
    title: "Highway Bridge Construction",
    category: "infrastructure",
    image: "https://images.unsplash.com/photo-1431576901776-e539bd916ba2?w=800&auto=format&fit=crop",
    description: "Critical infrastructure project connecting communities with safety and durability as top priorities.",
    client: "State Transportation Department",
    location: "Denver, CO",
    year: "2021",
    size: "1.2 miles",
    services: ["Engineering", "Construction", "Project Management"],
    awards: ["Infrastructure Excellence Award"]
  },
  {
    id: 5,
    title: "Corporate Headquarters",
    category: "commercial",
    image: "https://images.unsplash.com/photo-1449157291145-7efd050a4d0e?w=800&auto=format&fit=crop",
    description: "Flagship office building designed to represent the client's brand and corporate values.",
    client: "Global Finance Corp",
    location: "San Francisco, CA",
    year: "2022",
    size: "78,000 sq ft",
    services: ["Architecture", "Construction", "Interior Design"],
    awards: ["Corporate Architecture Award"]
  },
  {
    id: 6,
    title: "Eco-Friendly Housing Complex",
    category: "residential",
    image: "https://images.unsplash.com/photo-1459767129954-1b1c1f9b9ace?w=800&auto=format&fit=crop",
    description: "Sustainable residential development featuring energy-efficient design and green spaces.",
    client: "Green Living Developments",
    location: "Portland, OR",
    year: "2023",
    size: "65,000 sq ft",
    services: ["Sustainable Design", "Construction", "Landscaping"],
    awards: ["Green Housing Initiative Award"]
  },
  {
    id: 7,
    title: "Historic Theatre Restoration",
    category: "renovation",
    image: "https://images.unsplash.com/photo-1518005020951-eccb494ad742?w=800&auto=format&fit=crop",
    description: "Careful restoration of a 1920s theatre to preserve historical elements while upgrading facilities.",
    client: "City Arts Foundation",
    location: "Boston, MA",
    year: "2022",
    size: "18,000 sq ft",
    services: ["Historic Preservation", "Renovation", "Interior Design"],
    awards: ["Heritage Preservation Award", "Cultural Restoration Excellence"]
  },
  {
    id: 8,
    title: "Urban Transit Station",
    category: "infrastructure",
    image: "https://images.unsplash.com/photo-1575517111839-3a3843ee7c5b?w=800&auto=format&fit=crop",
    description: "Modern transit hub designed for efficiency, accessibility, and integration with urban surroundings.",
    client: "Metropolitan Transit Authority",
    location: "Seattle, WA",
    year: "2023",
    size: "35,000 sq ft",
    services: ["Urban Planning", "Architecture", "Construction"],
    awards: ["Urban Mobility Award"]
  },
  {
    id: 9,
    title: "Luxury Hotel & Spa",
    category: "commercial",
    image: "https://images.unsplash.com/photo-1573167243872-43c6433b9d40?w=800&auto=format&fit=crop",
    description: "Five-star accommodations with premium amenities, designed to deliver an exceptional guest experience.",
    client: "Luxury Hospitality Group",
    location: "Miami, FL",
    year: "2022",
    size: "95,000 sq ft",
    services: ["Architecture", "Interior Design", "Construction"],
    awards: ["Hospitality Design Excellence Award"]
  },
  {
    id: 10,
    title: "Smart Home Development",
    category: "residential",
    image: "https://images.unsplash.com/photo-1416331108676-a22ccb276e35?w=800&auto=format&fit=crop",
    description: "Technology-integrated residential community with smart home features and sustainable design.",
    client: "Future Living Development",
    location: "Austin, TX",
    year: "2023",
    size: "42,000 sq ft",
    services: ["Smart Home Integration", "Architecture", "Construction"],
    awards: ["Innovation in Residential Design Award"]
  },
  {
    id: 11,
    title: "Industrial Warehouse Conversion",
    category: "renovation",
    image: "https://images.unsplash.com/photo-1505409859467-3a796fd5798e?w=800&auto=format&fit=crop",
    description: "Transformation of an industrial warehouse into creative office space, preserving industrial character.",
    client: "Creative Workspaces Inc",
    location: "Nashville, TN",
    year: "2022",
    size: "28,000 sq ft",
    services: ["Adaptive Reuse", "Interior Design", "Construction"],
    awards: ["Adaptive Reuse Excellence Award"]
  },
  {
    id: 12,
    title: "Public Park & Amphitheater",
    category: "infrastructure",
    image: "https://images.unsplash.com/photo-1493246507139-91e8fad9978e?w=800&auto=format&fit=crop",
    description: "Community recreational space featuring landscaped gardens, walking paths, and outdoor performance venue.",
    client: "City Parks Department",
    location: "Minneapolis, MN",
    year: "2023",
    size: "12 acres",
    services: ["Landscape Architecture", "Civil Engineering", "Construction"],
    awards: ["Public Space Design Award"]
  }
];

// Project categories with icons
const categories = [
  { id: "all", label: "All Projects", icon: SquareStack },
  { id: "commercial", label: "Commercial", icon: Building },
  { id: "residential", label: "Residential", icon: Home },
  { id: "renovation", label: "Renovation", icon: PenTool },
  { id: "infrastructure", label: "Infrastructure", icon: Landmark }
];

// Project card component with redesigned UI
const ProjectCard = ({ project, onClick }: { project: any, onClick: () => void }) => (
  <div 
    className="group relative overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer h-[400px]"
    onClick={onClick}
  >
    <div className="absolute inset-0">
      <img 
        src={project.image} 
        alt={project.title} 
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent"></div>
    </div>
    
    <div className="absolute top-4 left-4 z-10">
      <Badge className="bg-construction-orange text-white border-none">
        {project.category}
      </Badge>
    </div>
    
    <div className="absolute bottom-0 left-0 right-0 p-6 text-white z-10">
      <div className="transform transition-transform duration-300 group-hover:translate-y-[-10px]">
        <h3 className="text-xl sm:text-2xl font-bold mb-2">{project.title}</h3>
        
        <div className="flex items-center text-sm text-white/80 mb-3">
          <MapPin className="h-4 w-4 mr-1 text-construction-orange" />
          <span>{project.location}</span>
          <span className="mx-2">•</span>
          <Calendar className="h-4 w-4 mr-1 text-construction-orange" />
          <span>{project.year}</span>
        </div>
        
        <p className="text-sm text-white/90 mb-4 line-clamp-2 group-hover:line-clamp-none transition-all duration-300">
          {project.description}
        </p>
        
        <Button 
          variant="outline" 
          size="sm" 
          className="border-white text-white hover:bg-white hover:text-construction-blue mt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        >
          View Details
        </Button>
      </div>
    </div>
  </div>
);

// Project modal component with enhanced design
const ProjectModal = ({ project, isOpen, onClose }: { project: any, isOpen: boolean, onClose: () => void }) => {
  if (!isOpen || !project) return null;
  
  return (
    <>
      <div 
        className="fixed inset-0 bg-black bg-opacity-75 z-50 flex items-center justify-center p-4"
        onClick={onClose}
      >
        <div 
          className="bg-white rounded-lg max-w-5xl w-full max-h-[90vh] overflow-y-auto"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="relative">
            <img 
              src={project.image} 
              alt={project.title}
              className="w-full h-64 md:h-96 object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
            <div className="absolute bottom-6 left-6 text-white">
              <Badge className="bg-construction-orange text-white border-none mb-2">
                {project.category}
              </Badge>
              <h2 className="text-3xl font-bold">{project.title}</h2>
            </div>
            <button 
              className="absolute top-4 right-4 bg-white text-construction-blue rounded-full p-2 shadow-lg hover:bg-gray-100 transition-colors"
              onClick={onClose}
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          
          <div className="p-6 md:p-8">
            <div className="flex flex-col md:flex-row gap-8 mb-8">
              <div className="md:w-2/3">
                <h3 className="text-lg font-semibold text-construction-blue mb-3">Project Overview</h3>
                <p className="text-gray-700 mb-6">
                  {project.description}
                </p>
                
                <div className="space-y-4">
                  <div className="flex items-start">
                    <Users className="h-5 w-5 text-construction-orange mt-1 mr-3" />
                    <div>
                      <h4 className="font-medium text-gray-900">Client</h4>
                      <p className="text-gray-600">{project.client}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <MapPin className="h-5 w-5 text-construction-orange mt-1 mr-3" />
                    <div>
                      <h4 className="font-medium text-gray-900">Location</h4>
                      <p className="text-gray-600">{project.location}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <Calendar className="h-5 w-5 text-construction-orange mt-1 mr-3" />
                    <div>
                      <h4 className="font-medium text-gray-900">Completion Year</h4>
                      <p className="text-gray-600">{project.year}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <Workflow className="h-5 w-5 text-construction-orange mt-1 mr-3" />
                    <div>
                      <h4 className="font-medium text-gray-900">Project Size</h4>
                      <p className="text-gray-600">{project.size}</p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="md:w-1/3">
                <div className="bg-gray-50 p-6 rounded-lg">
                  <h3 className="text-lg font-semibold text-construction-blue mb-4">Services Provided</h3>
                  <ul className="space-y-2">
                    {project.services.map((service: string, index: number) => (
                      <li key={index} className="flex items-center">
                        <div className="h-2 w-2 bg-construction-orange rounded-full mr-2"></div>
                        <span className="text-gray-700">{service}</span>
                      </li>
                    ))}
                  </ul>
                  
                  {project.awards && project.awards.length > 0 && (
                    <>
                      <h3 className="text-lg font-semibold text-construction-blue mt-6 mb-4">Awards & Recognition</h3>
                      <ul className="space-y-2">
                        {project.awards.map((award: string, index: number) => (
                          <li key={index} className="flex items-center">
                            <div className="text-construction-orange mr-2">🏆</div>
                            <span className="text-gray-700">{award}</span>
                          </li>
                        ))}
                      </ul>
                    </>
                  )}
                </div>
              </div>
            </div>
            
            <div className="border-t pt-6 flex justify-between items-center">
              <p className="text-sm text-gray-600">Interested in a similar project?</p>
              <Button className="btn-primary">Contact Our Team</Button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

const ProjectsSection = () => {
  const [activeCategory, setActiveCategory] = useState("all");
  const [filteredProjects, setFilteredProjects] = useState(projectsData);
  const [selectedProject, setSelectedProject] = useState<any>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [visibleProjects, setVisibleProjects] = useState(6);
  const sectionRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    if (activeCategory === "all") {
      setFilteredProjects(projectsData);
    } else {
      setFilteredProjects(projectsData.filter(project => project.category === activeCategory));
    }
    // Reset visible projects when category changes
    setVisibleProjects(6);
  }, [activeCategory]);
  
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

  const openModal = (project: any) => {
    setSelectedProject(project);
    setIsModalOpen(true);
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    setIsModalOpen(false);
    document.body.style.overflow = 'auto';
  };
  
  const handleLoadMore = () => {
    setVisibleProjects(prev => Math.min(prev + 6, filteredProjects.length));
  };

  return (
    <section id="projects" ref={sectionRef} className="section-padding bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 reveal">
          <h2 className="section-title">Our Featured Projects</h2>
          <p className="section-subtitle">
            Showcasing excellence in design, engineering, and project execution
          </p>
          
          <div className="flex flex-wrap justify-center gap-2 mt-8">
            {categories.map((category, index) => {
              const IconComponent = category.icon;
              return (
                <Button
                  key={index}
                  variant={activeCategory === category.id ? "default" : "outline"}
                  className={`
                    ${activeCategory === category.id 
                      ? 'bg-construction-blue hover:bg-construction-blue/90' 
                      : 'text-construction-blue border-construction-blue hover:bg-construction-blue/10'
                    }
                  `}
                  onClick={() => setActiveCategory(category.id)}
                >
                  <IconComponent className="h-4 w-4 mr-1" />
                  {category.label}
                </Button>
              );
            })}
          </div>
        </div>
        
        <div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 reveal"
          style={{
            transition: 'all 0.5s ease-out',
          }}
        >
          {filteredProjects.slice(0, visibleProjects).map((project) => (
            <ProjectCard 
              key={project.id} 
              project={project} 
              onClick={() => openModal(project)}
            />
          ))}
        </div>
        
        {visibleProjects < filteredProjects.length && (
          <div className="text-center mt-12 reveal">
            <Button 
              className="btn-primary"
              onClick={handleLoadMore}
            >
              Load More Projects
            </Button>
          </div>
        )}
      </div>
      
      <ProjectModal 
        project={selectedProject} 
        isOpen={isModalOpen} 
        onClose={closeModal} 
      />
    </section>
  );
};

export default ProjectsSection;
