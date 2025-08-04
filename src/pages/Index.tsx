import Navigation from '@/components/Navigation';
import BackgroundStars from '@/components/BackgroundStars';
import HeroSection from '@/components/HeroSection';
import EventTasksSection from '@/components/EventTasksSection';
import IdeathonSection from '@/components/IdeathonSection';
import AxpoQuizzesSection from '@/components/AxpoQuizzesSection';
import AboutUsSection from '@/components/AboutUsSection';
import PastEventsSection from '@/components/PastEventsSection';
import SponsorsSection from '@/components/SponsorsSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';

const Index = () => {
  return (
    <div className="relative min-h-screen">
      {/* Background Stars */}
      <BackgroundStars />

      {/* Navigation */}
      <Navigation />

      {/* Main Content */}
      <main className="relative z-10">
        <HeroSection />
        <EventTasksSection />
        <IdeathonSection />
        <AxpoQuizzesSection />
        <AboutUsSection />
        <PastEventsSection />
        <SponsorsSection />
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default Index;
