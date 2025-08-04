import { Button } from '@/components/ui/button';
import universeHD from '@/assets/universe-hd.gif';

const HeroSection = () => {
  const scrollToEvents = () => {
    const element = document.getElementById('event-tasks-section');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero-section"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
      style={{
        paddingTop: 'var(--header-height)',
        backgroundImage: `linear-gradient(to bottom, rgba(0,0,0,0.4) 0%, rgba(0,0,0,0.6) 100%), url(${universeHD})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center center',
        backgroundRepeat: 'no-repeat',
      }}
    >
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/20 to-background/80 z-10" />

      {/* Main Content */}
      <div className="relative z-20 max-w-6xl mx-auto px-6 text-center">
        {/* Main Title */}
        <h1 className="font-montserrat font-black text-5xl md:text-7xl lg:text-9xl text-foreground mb-6 text-glow tracking-wider">
          Space Axpo 2025
        </h1>

        {/* Subtitle */}
        <p className="font-lato text-xl md:text-2xl lg:text-3xl text-muted-foreground mb-12 max-w-4xl mx-auto leading-relaxed">
          Exploring the Frontiers of Innovation and Beyond
        </p>

        {/* Event Date */}
        <div className="mb-20">
          <div className="bg-card/80 backdrop-blur-sm border border-border rounded-2xl p-8 max-w-2xl mx-auto shadow-cosmic">
            <h3 className="font-orbitron text-2xl md:text-3xl text-accent-blue mb-4 text-glow-secondary">
              Event Date
            </h3>
            <p className="font-montserrat text-3xl md:text-4xl lg:text-5xl text-foreground font-bold mb-2">
              23rd August 2025
            </p>
            <p className="font-lato text-lg md:text-xl text-muted-foreground mb-2">
              Saturday
            </p>
            <p className="font-lato text-sm md:text-base text-accent-purple italic">
              On account of National Space Day
            </p>
          </div>
        </div>

        {/* About Section */}
        <div className="mb-12">
          <h2 className="font-orbitron text-3xl md:text-4xl lg:text-5xl text-foreground mb-8 text-glow-secondary">
            About
          </h2>
          <p className="font-lato text-base md:text-lg lg:text-xl text-muted-foreground leading-relaxed max-w-5xl mx-auto mb-12 text-justify md:text-center">
            Space Axpo 2025 is an annual gathering of pioneers, visionaries, and innovators from across the country,
            dedicated to pushing the boundaries of space exploration and technological advancement. Join us as we
            delve into groundbreaking research, discuss future missions, and showcase the next generation of cosmic
            innovations. This event is a unique platform for networking, collaboration, and inspiring the next era
            of space discovery.
          </p>
        </div>

        {/* CTA Button */}
        <Button
          onClick={scrollToEvents}
          size="lg"
          className="bg-primary hover:bg-primary-glow text-primary-foreground font-lato font-semibold text-lg px-12 py-6 rounded-xl transition-all duration-300 hover:scale-105 hover:shadow-cosmic transform"
        >
          Discover More
        </Button>
      </div>
    </section>
  );
};

export default HeroSection;