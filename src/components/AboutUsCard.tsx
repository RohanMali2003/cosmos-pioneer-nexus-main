interface AboutUsCardProps {
    title: string;
    description: string;
    image: string;
    imageAlt: string;
}

const AboutUsCard = ({ title, description, image, imageAlt }: AboutUsCardProps) => {
    return (
        <div className="bg-card/95 backdrop-blur-sm border border-border rounded-2xl overflow-hidden shadow-card hover:shadow-cosmic transition-all duration-300 hover:-translate-y-2 group h-full flex flex-col">
            {/* Image Section - Full width, no cropping */}
            <div className="relative w-full overflow-hidden flex-shrink-0">
                <img
                    src={image}
                    alt={imageAlt}
                    className="w-full h-auto object-contain transition-transform duration-300 group-hover:scale-105"
                />
            </div>

            {/* Content Section */}
            <div className="p-8 flex-grow flex flex-col">
                <h3 className="font-orbitron font-bold text-xl md:text-2xl text-card-foreground mb-6 group-hover:text-accent-blue transition-colors duration-300 text-center">
                    {title}
                </h3>
                <p className="font-lato text-muted-foreground leading-relaxed text-base md:text-lg flex-grow text-center">
                    {description}
                </p>
            </div>
        </div>
    );
};

export default AboutUsCard;
