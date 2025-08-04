import { Mail, Phone, MapPin, Linkedin, Instagram } from 'lucide-react';

const ContactSection = () => {

  const contactInfo = [
    {
      icon: Mail,
      label: "Email",
      value: "event@spaceaxpo.axsx.in",
      href: "mailto:event@spaceaxpo.axsx.in"
    },
    {
      icon: Phone,
      label: "Phone",
      value: "+91 9284897041",
      href: "tel:+919284897041"
    },
    {
      icon: MapPin,
      label: "Location",
      value: "PVG COETM, Pune, India",
      href: "https://maps.app.goo.gl/Kyq6tZPrDTndQBYQ9"
    }
  ];

  const socialLinks = [
    { icon: Instagram, href: "https://www.instagram.com/spaceaxpo", label: "Instagram" }
  ];

  return (
    <section id="contact-section" className="py-20 md:py-32 px-6 relative">
      <div className="max-w-7xl mx-auto">
        {/* Section Title */}
        <h2 className="font-montserrat font-bold text-4xl md:text-5xl lg:text-6xl text-foreground text-center mb-16 text-glow">
          Contact Us
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* Main Contact Info - Left Column */}
          <div className="bg-card/95 backdrop-blur-sm border border-border rounded-2xl p-8 shadow-card">
            <h3 className="font-orbitron font-semibold text-2xl text-card-foreground mb-8 text-center">
              Get in Touch
            </h3>

            <div className="space-y-6">
              {contactInfo.map((info, index) => (
                <a
                  key={index}
                  href={info.href}
                  className="flex items-center space-x-4 p-4 rounded-lg hover:bg-accent/10 transition-colors duration-300 group"
                >
                  <div className="p-3 bg-accent/20 rounded-full group-hover:bg-accent-blue/30 transition-colors duration-300 flex-shrink-0">
                    <info.icon className="text-accent-blue group-hover:text-accent-purple transition-colors duration-300" size={24} />
                  </div>
                  <div className="min-w-0">
                    <p className="font-lato font-semibold text-foreground text-lg">{info.label}</p>
                    <p className="font-lato text-muted-foreground">{info.value}</p>
                  </div>
                </a>
              ))}
            </div>

            {/* Social Media in Main Card */}
            <div className="mt-8 pt-6 border-t border-border">
              <h4 className="font-orbitron font-semibold text-lg text-card-foreground mb-4 text-center">
                Follow Us
              </h4>
              <div className="flex justify-center">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    aria-label={social.label}
                    className="p-3 bg-accent/20 rounded-full hover:bg-accent-blue/30 transition-all duration-300 hover:scale-110 group"
                  >
                    <social.icon className="text-accent-blue group-hover:text-accent-purple transition-colors duration-300" size={24} />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Event Date - Right Column */}
          <div className="bg-card/95 backdrop-blur-sm border border-border rounded-2xl p-8 shadow-card flex items-center justify-center">
            <div className="text-center">
              <h3 className="font-orbitron font-semibold text-2xl text-card-foreground mb-8">
                Event Date
              </h3>

              <div className="p-8 bg-accent/10 rounded-xl">
                <p className="font-montserrat text-3xl md:text-4xl font-bold text-foreground mb-2">
                  23rd August 2025
                </p>
                <p className="font-lato text-xl text-muted-foreground mb-3">
                  Saturday
                </p>
                <p className="font-lato text-base text-accent-purple italic">
                  On account of National Space Day
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Organization Contacts - Full Width Row */}
        <div className="mt-12">
          <h3 className="font-orbitron font-semibold text-2xl text-foreground text-center mb-8">
            Organization Contacts
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Vishwahi Contact */}
            <div className="bg-card/95 backdrop-blur-sm border border-border rounded-2xl p-6 shadow-card">
              <h4 className="font-orbitron font-semibold text-xl text-card-foreground mb-6 text-center">
                Vishwahi, PVG's COETM
              </h4>
              <div className="space-y-4">
                <a
                  href="mailto:vishwahi@pvgcoet.ac.in"
                  className="flex items-center space-x-3 p-3 rounded-lg hover:bg-accent/10 transition-colors duration-300 group"
                >
                  <div className="p-2 bg-accent/20 rounded-full group-hover:bg-accent-blue/30 transition-colors duration-300">
                    <Mail className="text-accent-blue" size={18} />
                  </div>
                  <div>
                    <p className="font-lato text-muted-foreground">vishwahi@pvgcoet.ac.in</p>
                  </div>
                </a>
                <a
                  href="tel:+91 9284897041"
                  className="flex items-center space-x-3 p-3 rounded-lg hover:bg-accent/10 transition-colors duration-300 group"
                >
                  <div className="p-2 bg-accent/20 rounded-full group-hover:bg-accent-blue/30 transition-colors duration-300">
                    <Phone className="text-accent-blue" size={18} />
                  </div>
                  <div>
                    <p className="font-lato text-muted-foreground">+91 92848 97041</p>
                  </div>
                </a>
                <div className="flex space-x-4 justify-center pt-2">
                  <a
                    href="https://www.instagram.com/pvg_astro_club/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 bg-accent/20 rounded-full hover:bg-accent-blue/30 transition-all duration-300 hover:scale-110 group"
                  >
                    <Instagram className="text-accent-blue group-hover:text-accent-purple transition-colors duration-300" size={18} />
                  </a>
                  <a
                    href="https://www.linkedin.com/in/pvgcoet-astronomy-club/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 bg-accent/20 rounded-full hover:bg-accent-blue/30 transition-all duration-300 hover:scale-110 group"
                  >
                    <Linkedin className="text-accent-blue group-hover:text-accent-purple transition-colors duration-300" size={18} />
                  </a>
                </div>
              </div>
            </div>

            {/* AXSX Contact */}
            <div className="bg-card/95 backdrop-blur-sm border border-border rounded-2xl p-6 shadow-card">
              <h4 className="font-orbitron font-semibold text-xl text-card-foreground mb-6 text-center">
                AXSX
              </h4>
              <div className="space-y-4">
                <a
                  href="mailto:info@axsx.in"
                  className="flex items-center space-x-3 p-3 rounded-lg hover:bg-accent/10 transition-colors duration-300 group"
                >
                  <div className="p-2 bg-accent/20 rounded-full group-hover:bg-accent-blue/30 transition-colors duration-300">
                    <Mail className="text-accent-blue" size={18} />
                  </div>
                  <div>
                    <p className="font-lato text-muted-foreground">info@axsx.in</p>
                  </div>
                </a>
                <a
                  href="tel:+91 9422517304"
                  className="flex items-center space-x-3 p-3 rounded-lg hover:bg-accent/10 transition-colors duration-300 group"
                >
                  <div className="p-2 bg-accent/20 rounded-full group-hover:bg-accent-blue/30 transition-colors duration-300">
                    <Phone className="text-accent-blue" size={18} />
                  </div>
                  <div>
                    <p className="font-lato text-muted-foreground">+91 94225 17304</p>
                  </div>
                </a>
                <div className="flex space-x-4 justify-center pt-2">
                  <a
                    href="https://www.instagram.com/axsxofficial"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 bg-accent/20 rounded-full hover:bg-accent-blue/30 transition-all duration-300 hover:scale-110 group"
                  >
                    <Instagram className="text-accent-blue group-hover:text-accent-purple transition-colors duration-300" size={18} />
                  </a>
                  <a
                    href="https://www.linkedin.com/company/aeronautics-and-space-exploration/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 bg-accent/20 rounded-full hover:bg-accent-blue/30 transition-all duration-300 hover:scale-110 group"
                  >
                    <Linkedin className="text-accent-blue group-hover:text-accent-purple transition-colors duration-300" size={18} />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;