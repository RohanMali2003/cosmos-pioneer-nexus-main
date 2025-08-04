import { useEffect, useState } from 'react';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import pustakwaleLogo from '@/assets/pustakwale.png';

const SponsorsSection = () => {
    const [api, setApi] = useState<any>();

    useEffect(() => {
        if (!api) {
            return;
        }

        const interval = setInterval(() => {
            api.scrollNext();
        }, 4000); // Slightly slower for sponsor logos

        return () => clearInterval(interval);
    }, [api]);

    // Sample sponsor data - replace with actual sponsor logos and information
    const sponsors = [
        {
            name: "Pustakwale",
            logo: pustakwaleLogo, // Replace with actual Pustakwale logo
            description: "PustakWale has been bringing books directly to communities—housing complexes, workplaces, and schools—since 2020, inspiring everyone to bond over reading and sparking lively discussions.",
            website: "https://pustakwale.net/"
        },
        {
            name: "",
            logo: "",
            description: "",
            website: ""
        },
        {
            name: "",
            logo: "",
            description: "",
            website: ""
        },
        {
            name: "",
            logo: "",
            description: "",
            website: ""
        },
        {
            name: "",
            logo: "",
            description: "",
            website: ""
        }
    ];

    return (
        <section id="sponsors-section" className="py-20 md:py-32 px-6 relative">
            <div className="max-w-7xl mx-auto">
                {/* Section Title */}
                <h2 className="font-montserrat font-bold text-4xl md:text-5xl lg:text-6xl text-foreground text-center mb-8 text-glow">
                    Our Sponsors
                </h2>

                <p className="font-lato text-lg md:text-xl text-muted-foreground text-center mb-16 max-w-3xl mx-auto">
                    We are grateful to our amazing sponsors who make our cosmic journey possible. Their support enables us to push the boundaries of space exploration and innovation.
                </p>

                {/* Sponsors Carousel */}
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
                            {sponsors.map((sponsor, index) => (
                                <CarouselItem key={index} className="pl-4 md:pl-6 basis-full sm:basis-1/2 lg:basis-1/3 xl:basis-1/4">
                                    {sponsor.name ? (
                                        <div
                                            className="group cursor-pointer h-full"
                                            onClick={() => {
                                                if (sponsor.website) {
                                                    window.open(sponsor.website, '_blank');
                                                }
                                            }}
                                        >
                                            <div className="bg-card/95 backdrop-blur-sm border border-border rounded-2xl p-6 shadow-card hover:shadow-cosmic transition-all duration-300 hover:-translate-y-2 h-full flex flex-col">
                                                {/* Sponsor Logo */}
                                                <div className="relative h-32 mb-4 overflow-hidden rounded-xl bg-white/5">
                                                    <img
                                                        src={sponsor.logo}
                                                        alt={sponsor.name}
                                                        className="w-full h-full object-contain p-4 transition-transform duration-300 group-hover:scale-105"
                                                    />
                                                </div>

                                                {/* Sponsor Information */}
                                                <div className="flex-grow flex flex-col text-center">
                                                    <h3 className="font-orbitron font-bold text-lg md:text-xl text-card-foreground mb-4 group-hover:text-accent-blue transition-colors duration-300">
                                                        {sponsor.name}
                                                    </h3>

                                                    <p className="font-lato text-muted-foreground text-sm leading-relaxed flex-grow">
                                                        {sponsor.description}
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    ) : (
                                        <div className="group h-full">
                                            <div className="bg-card/50 backdrop-blur-sm border border-border/50 rounded-2xl p-6 h-full flex flex-col items-center justify-center opacity-30">
                                                <div className="relative h-32 mb-4 overflow-hidden rounded-xl bg-white/5 w-full"></div>
                                                <div className="flex-grow flex flex-col text-center justify-center">
                                                    <p className="font-lato text-muted-foreground text-sm">
                                                        Sponsor Slot Available
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    )}
                                </CarouselItem>
                            ))}
                        </CarouselContent>
                        <CarouselPrevious className="-left-12 md:-left-16" />
                        <CarouselNext className="-right-12 md:-right-16" />
                    </Carousel>
                </div>

                {/* Call to Action for Potential Sponsors */}
                <div className="text-center mt-16">
                    <p className="font-lato text-muted-foreground mb-6 text-lg">
                        Interested in becoming a sponsor?
                    </p>
                    <button
                        onClick={() => {
                            const contactSection = document.getElementById('contact-section');
                            if (contactSection) {
                                contactSection.scrollIntoView({ behavior: 'smooth' });
                            }
                        }}
                        className="bg-accent-blue/20 hover:bg-accent-blue/30 text-accent-blue border border-accent-blue/30 hover:border-accent-blue/50 font-lato font-semibold px-8 py-3 rounded-xl transition-all duration-300 hover:scale-105"
                    >
                        Contact Us
                    </button>
                </div>
            </div>
        </section>
    );
};

export default SponsorsSection;
