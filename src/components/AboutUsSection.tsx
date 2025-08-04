import AboutUsCard from './AboutUsCard';
import vishwahiLogo from '@/assets/Vishwahi.jpeg';
import axsxLogo from '@/assets/AXSX.jpg';

const AboutUsSection = () => {
    const aboutUsCards = [
        {
            title: "Vishwahi, PVG's COETM",
            description: "Vishwahi is the official student astronomy club of PVG's College of Engineering, Technology and Management, Pune, founded in 2023. Our club is dedicated to fostering a passion for astronomy and space science among students and the wider community. We organize stargazing sessions, workshops, seminars, guest lectures, and space-related events to promote scientific curiosity and astronomical education. Through our diverse activities and collaborative approach, we aim to inspire the next generation of astronomers and space enthusiasts while bridging the gap between academic learning and practical astronomical observation. Join us in exploring the wonders of the cosmos.",
            image: vishwahiLogo,
            imageAlt: "Vishwahi logo"
        },
        {
            title: "Aeronautics and Space Exploration (AXSX)",
            description: "Aeronautics and Space Exploration (AXSX) is a group of dedicated astronomers who have promoted astronomy and space science to youth for over 12 years. Initially founded by three individuals, the group now boasts over 1,000 members. AXSX aims to become a leading hub for astronomy both in India and globally. Through its non-profit branch, the Astronomy and Aerospace Research Organization, AXSX provides opportunities for aspiring scientists to showcase their talents and advances astronomy in society. The organization is committed to taking stargazing and space exploration to new heights.",
            image: axsxLogo,
            imageAlt: "AXSX logo"
        },
    ];

    return (
        <section id="about-us-section" className="py-20 md:py-32 px-6 relative">
            <div className="max-w-6xl mx-auto">
                {/* Section Title */}
                <h2 className="font-montserrat font-bold text-4xl md:text-5xl lg:text-6xl text-foreground text-center mb-16 text-glow">
                    About Us
                </h2>

                {/* About Us Cards Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 max-w-5xl mx-auto">
                    {aboutUsCards.map((card, index) => (
                        <div key={index} className="flex justify-center">
                            <div className="w-full max-w-md">
                                <AboutUsCard
                                    title={card.title}
                                    description={card.description}
                                    image={card.image}
                                    imageAlt={card.imageAlt}
                                />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default AboutUsSection;