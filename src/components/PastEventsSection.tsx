import { useEffect, useState } from 'react';
import event1 from '@/assets/event-1.jpg';
import event2 from '@/assets/event-2.jpg';
import event3 from '@/assets/event-3.jpg';
import event4 from '@/assets/event-4.webp';
import event5 from '@/assets/event-5.jpeg';
import event6 from '@/assets/event-6.jpeg';
import event7 from '@/assets/event-7.jpeg';
import event8 from '@/assets/event-8.jpeg';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';

const PastEventsSection = () => {
  const [api, setApi] = useState<any>();

  useEffect(() => {
    if (!api) {
      return;
    }

    const interval = setInterval(() => {
      api.scrollNext();
    }, 3000);

    return () => clearInterval(interval);
  }, [api]);

  const events = [
    {
      image: event1,
      caption: "2025 Stargazing- PVGCOETM Pune",
      description: "Stargazing event showcasing the wonders of the cosmos with telescopes and expert guidance."
    },
    {
      image: event2,
      caption: "IUCAA Visit, National Science Day 2025",
      description: "Exciting visit to the Inter-University Centre for Astronomy and Astrophysics, celebrating National Science Day with hands-on activities and lectures."
    },
    {
      image: event3,
      caption: "IISER visit on National Science Day, 2024",
      description: "Engaging activities and discussions on cutting-edge research in astronomy."
    },
    {
      image: event4,
      caption: "AXSX Sky Watch Party",
      description: "An evening of stargazing and exploration of the night sky."
    },
    {
      image: event5,
      caption: "Radio Astronomy Center Visit",
      description: "Vishwahi members visited the Radio Astronomy Center, exploring the fascinating world of radio waves and their role in space exploration."
    },
    {
      image: event6,
      caption: "AXSX Stargazing, Panshet",
      description: "An immersive stargazing experience at Panshet, exploring the beauty of the night sky with fellow enthusiasts."
    },
    {
      image: event7,
      caption: "Excursion to U R Rao Satellite Centre",
      description: "Vishwahi members had an immersive experience at the U R Rao Satellite Centre, exploring the intricacies of satellite technology and space research."
    },
    {
      image: event8,
      caption: "Ooty Radio Telescope Visit",
      description: "Vishwahi members joined an excursion at the Ooty Radio Telescope, exploring the fascinating world of radio astronomy."
    }
  ];

  return (
    <section id="past-events-section" className="py-20 md:py-32 px-6 relative">
      <div className="max-w-7xl mx-auto">
        {/* Section Title */}
        <h2 className="font-montserrat font-bold text-4xl md:text-5xl lg:text-6xl text-foreground text-center mb-16 text-glow">
          Our Past Events & Milestones
        </h2>

        {/* Events Carousel */}
        <div className="relative px-12 md:px-16">
          <Carousel
            setApi={setApi}
            opts={{
              align: "start",
              loop: true,
              dragFree: true,
              containScroll: "trimSnaps",
            }}
            className="w-full max-w-6xl mx-auto"
          >
            <CarouselContent className="-ml-4 md:-ml-6">
              {events.map((event, index) => (
                <CarouselItem key={index} className="pl-4 md:pl-6 basis-full sm:basis-1/2 lg:basis-1/2 xl:basis-1/3">
                  <div className="group cursor-pointer">
                    <div className="relative overflow-hidden rounded-2xl shadow-card hover:shadow-cosmic transition-all duration-300 hover:-translate-y-2">
                      <img
                        src={event.image}
                        alt={event.caption}
                        className="w-full h-80 md:h-96 object-cover transition-transform duration-300 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      <div className="absolute bottom-6 left-6 right-6 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 opacity-0 group-hover:opacity-100">
                        <p className="text-white font-lato text-base md:text-lg leading-relaxed">
                          {event.description}
                        </p>
                      </div>
                    </div>
                    <div className="mt-6 text-center">
                      <h3 className="font-orbitron font-semibold text-xl md:text-2xl text-foreground group-hover:text-accent-blue transition-colors duration-300">
                        {event.caption}
                      </h3>
                    </div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="-left-12 md:-left-16" />
            <CarouselNext className="-right-12 md:-right-16" />
          </Carousel>
        </div>
      </div>
    </section>
  );
};

export default PastEventsSection;