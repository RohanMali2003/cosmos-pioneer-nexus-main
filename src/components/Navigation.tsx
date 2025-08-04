import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  const navLinks = [
    { title: 'Overview', id: 'hero-section' },
    { title: 'Events', id: 'event-tasks-section' },
    { title: 'Ideathon', id: 'ideathon-section' },
    { title: 'Gallery', id: 'past-events-section' },
    { title: 'Contact Us', id: 'contact-section' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${isScrolled
          ? 'bg-background/85 backdrop-blur-md shadow-2xl'
          : 'bg-background/60 backdrop-blur-sm'
        }`}
      style={{ height: 'var(--header-height)' }}
    >
      <div className="max-w-7xl mx-auto px-6 h-full flex justify-between items-center">
        {/* Logo */}
        <button
          onClick={() => scrollToSection('hero-section')}
          className="font-montserrat font-bold text-2xl md:text-3xl text-foreground hover:text-primary transition-colors duration-300"
        >
          Space Axpo 2025
        </button>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center space-x-8">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => scrollToSection(link.id)}
              className="font-lato font-medium text-foreground hover:text-accent-blue transition-all duration-300 hover:-translate-y-0.5 text-lg"
            >
              {link.title}
            </button>
          ))}
        </nav>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="lg:hidden p-2 text-foreground hover:text-accent-blue transition-colors duration-300"
          aria-label="Toggle menu"
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <div
        className={`lg:hidden fixed inset-0 bg-background/95 backdrop-blur-md z-40 transition-all duration-300 ${isMenuOpen
            ? 'opacity-100 visible'
            : 'opacity-0 invisible'
          }`}
        style={{ top: 'var(--header-height)' }}
      >
        <nav className="flex flex-col items-center justify-center h-full space-y-8">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => scrollToSection(link.id)}
              className="font-lato font-medium text-2xl text-foreground hover:text-accent-blue transition-all duration-300 hover:scale-110"
            >
              {link.title}
            </button>
          ))}
        </nav>
      </div>
    </header>
  );
};

export default Navigation;