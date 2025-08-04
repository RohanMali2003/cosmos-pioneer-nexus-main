import { useEffect, useState } from 'react';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import muktanganImage from '@/assets/muktangan.jpg';
import prideImage from '@/assets/pride.png';
import bharateImage from '@/assets/bharate.avif';
import kvndaImage from '@/assets/kvndaschool.jpg';

const AxpoQuizzesSection = () => {
    const [api, setApi] = useState<any>();

    useEffect(() => {
        if (!api) {
            return;
        }

        const interval = setInterval(() => {
            api.scrollNext();
        }, 4000);

        return () => clearInterval(interval);
    }, [api]);

    const quizzes = [
        {
            title: "Muktangan English School",
            description: "Date: [Date to be announced]\n\nRound 1: Written Round\nRound 2: Buzzer Round",
            image: muktanganImage,
            imageAlt: "Muktangan English School space quiz"
        },
        {
            title: "Pride English School",
            description: "Date: Wednesday, 6th August, 2025.\n\nRound 1: Written Round\nRound 2: Buzzer Round",
            image: prideImage,
            imageAlt: "Pride English School astronomy challenge"
        },
        {
            title: "Bharate School",
            description: "Date: [Date to be announced]\n\nRound 1: Written Round\nRound 2: Buzzer Round",
            image: bharateImage,
            imageAlt: "Bharate School space science competition"
        },
        {
            title: "Kendriya Vidyalaya, Khadakwasla",
            description: "Date: [Date to be announced]\n\nRound 1: Written Round\nRound 2: Buzzer Round",
            image: kvndaImage,
            imageAlt: "Kendriya Vidyalaya rocket science challenge"
        }
    ];

    return (
        <section id="axpo-quizzes-section" className="py-20 md:py-32 px-6 relative">
            <div className="max-w-7xl mx-auto">
                {/* Section Title */}
                <h2 className="font-montserrat font-bold text-4xl md:text-5xl lg:text-6xl text-foreground text-center mb-8 text-glow">
                    Axpo School Quizzes
                </h2>

                <p className="font-lato text-lg md:text-xl text-muted-foreground text-center mb-16 max-w-4xl mx-auto">
                    Igniting young minds with our exciting space quizzes designed for secondary and high school students,
                    our educational quiz programs make learning about space fun and engaging while fostering the next generation of space enthusiasts.
                </p>

                {/* Quizzes Carousel */}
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
                            {quizzes.map((quiz, index) => (
                                <CarouselItem key={index} className="pl-4 md:pl-6 basis-full sm:basis-1/2 lg:basis-1/2 xl:basis-1/3">
                                    <div className="group cursor-pointer h-full">
                                        <div className="bg-card/95 backdrop-blur-sm border border-border rounded-2xl overflow-hidden shadow-card hover:shadow-cosmic transition-all duration-300 hover:-translate-y-2 h-full flex flex-col">
                                            {/* Quiz Image */}
                                            <div className="relative h-48 md:h-56 overflow-hidden flex-shrink-0">
                                                <img
                                                    src={quiz.image}
                                                    alt={quiz.imageAlt}
                                                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                                                />
                                            </div>

                                            {/* Quiz Information */}
                                            <div className="p-6 flex-grow flex flex-col">
                                                <h3 className="font-orbitron font-bold text-xl md:text-2xl text-card-foreground mb-4 group-hover:text-accent-blue transition-colors duration-300">
                                                    {quiz.title}
                                                </h3>

                                                <div className="font-lato text-muted-foreground text-sm md:text-base leading-relaxed flex-grow whitespace-pre-line">
                                                    {quiz.description}
                                                </div>
                                            </div>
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

export default AxpoQuizzesSection;
