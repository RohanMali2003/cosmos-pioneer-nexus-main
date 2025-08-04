import { Button } from '@/components/ui/button';
import { ExternalLink, Users, Trophy, Lightbulb } from 'lucide-react';

const IdeathonSection = () => {

  return (
    <section id="ideathon-section" className="py-20 md:py-32 px-6 relative">
      <div className="max-w-6xl mx-auto text-center">
        {/* Section Title */}
        <h2 className="font-montserrat font-bold text-4xl md:text-5xl lg:text-6xl text-foreground mb-12 text-glow">
          Axpo Ideathon: Innovate for Space
        </h2>

        {/* Description */}
        <p className="font-lato text-lg md:text-xl text-muted-foreground leading-relaxed mb-12 max-w-4xl mx-auto">
          The Axpo Ideathon challenges bright minds to develop innovative solutions for critical issues in space
          exploration and sustainability. Form teams, brainstorm, and present your revolutionary ideas to a panel
          of expert judges. Prizes await the most impactful and visionary projects!
        </p>

        {/* Registration Card */}
        <div className="bg-card/95 backdrop-blur-sm border border-border rounded-2xl p-8 md:p-12 shadow-card max-w-4xl mx-auto mb-8">
          <h3 className="font-orbitron font-bold text-2xl md:text-3xl text-card-foreground mb-8">
            Register for the Ideathon
          </h3>

          <p className="font-lato text-muted-foreground mb-8 text-lg leading-relaxed">
            Teams of 4 participants can register for the Axpo Ideathon. <br />Exciting cash prizes and certificates await the winners.
          </p>
          <p className="font-lato text-muted-foreground mb-8 text-lg leading-relaxed">
            Registration Deadline: Sunday, 17th August, 2025.<br />
            Don't miss your chance to contribute to the future of space exploration!
          </p>

          {/* Registration Button */}
          <Button
            size="lg"
            className="bg-accent-purple hover:bg-accent-cosmic text-white font-lato font-semibold text-lg px-8 py-6 rounded-xl transition-all duration-300 hover:scale-105 hover:shadow-cosmic inline-flex items-center gap-2"
            onClick={() => window.open('https://forms.gle/k3GRachkGyA7fnLN6', '_blank')}
          >
            Register Now
            <ExternalLink size={20} />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default IdeathonSection;