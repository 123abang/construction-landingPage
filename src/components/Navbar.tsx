
import React, { useState, useEffect } from 'react';
import { Menu, X, ChevronDown } from 'lucide-react';
import { Button } from "@/components/ui/button";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  
  const toggleDropdown = (name: string) => {
    if (activeDropdown === name) {
      setActiveDropdown(null);
    } else {
      setActiveDropdown(name);
    }
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
    setActiveDropdown(null);
  };

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white shadow-md py-2' : 'bg-transparent py-4'
      }`}
    >
      <div className="container mx-auto px-4 flex justify-between items-center">
        <a href="/" className="flex items-center space-x-2">
          <span className="text-construction-blue font-bold text-2xl">WOW</span>
          <span className="text-construction-orange font-bold text-2xl">BUILDERS</span>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center space-x-10">
          <a href="#home" className="nav-link">Home</a>
          
          <div className="relative group">
            <button 
              className="nav-link flex items-center"
              onClick={() => toggleDropdown('services')}
            >
              Services <ChevronDown className="ml-1 h-4 w-4" />
            </button>
            <div className="absolute top-full left-0 mt-2 bg-white shadow-lg rounded-md overflow-hidden opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 w-48 z-50">
              <a href="#services" className="block px-4 py-2 hover:bg-gray-100 text-gray-800" onClick={closeMenu}>Construction</a>
              <a href="#services" className="block px-4 py-2 hover:bg-gray-100 text-gray-800" onClick={closeMenu}>Renovation</a>
              <a href="#services" className="block px-4 py-2 hover:bg-gray-100 text-gray-800" onClick={closeMenu}>Architecture</a>
              <a href="#services" className="block px-4 py-2 hover:bg-gray-100 text-gray-800" onClick={closeMenu}>Project Management</a>
            </div>
          </div>
          
          <a href="#projects" className="nav-link">Projects</a>
          <a href="#testimonials" className="nav-link">Testimonials</a>
          <a href="#about" className="nav-link">About Us</a>
        </div>

        <div className="hidden lg:block">
          <Button className="btn-primary">Get A Quote</Button>
        </div>

        {/* Mobile Menu Trigger */}
        <div className="lg:hidden">
          <button 
            onClick={toggleMenu} 
            className="text-construction-blue hover:text-construction-orange transition-colors"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div 
        className={`lg:hidden absolute top-full left-0 right-0 bg-white shadow-lg transition-all duration-300 overflow-hidden ${
          isMenuOpen ? 'max-h-[calc(100vh-4rem)]' : 'max-h-0'
        }`}
      >
        <div className="container mx-auto px-4 py-4 space-y-4">
          <a href="#home" className="block py-2 text-gray-800 hover:text-construction-orange" onClick={closeMenu}>Home</a>
          
          <div>
            <button 
              className="flex items-center justify-between w-full py-2 text-gray-800 hover:text-construction-orange"
              onClick={() => toggleDropdown('services-mobile')}
            >
              <span>Services</span>
              <ChevronDown className={`h-4 w-4 transition-transform ${activeDropdown === 'services-mobile' ? 'rotate-180' : ''}`} />
            </button>
            <div className={`pl-4 space-y-2 overflow-hidden transition-all duration-300 ${activeDropdown === 'services-mobile' ? 'max-h-40 mt-2' : 'max-h-0'}`}>
              <a href="#services" className="block py-1 text-gray-600 hover:text-construction-orange" onClick={closeMenu}>Construction</a>
              <a href="#services" className="block py-1 text-gray-600 hover:text-construction-orange" onClick={closeMenu}>Renovation</a>
              <a href="#services" className="block py-1 text-gray-600 hover:text-construction-orange" onClick={closeMenu}>Architecture</a>
              <a href="#services" className="block py-1 text-gray-600 hover:text-construction-orange" onClick={closeMenu}>Project Management</a>
            </div>
          </div>
          
          <a href="#projects" className="block py-2 text-gray-800 hover:text-construction-orange" onClick={closeMenu}>Projects</a>
          <a href="#testimonials" className="block py-2 text-gray-800 hover:text-construction-orange" onClick={closeMenu}>Testimonials</a>
          <a href="#about" className="block py-2 text-gray-800 hover:text-construction-orange" onClick={closeMenu}>About Us</a>
          
          <Button className="btn-primary w-full" onClick={closeMenu}>Get A Quote</Button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
