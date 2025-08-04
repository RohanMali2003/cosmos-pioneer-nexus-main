import TaskCard from './TaskCard';

const EventTasksSection = () => {
  const events = [
    {
      title: "Keynote Address: The Future of Interstellar Travel",
      description: "Listen to leading astrophysicists as they unveil revolutionary concepts and discuss the monumental challenges and exciting possibilities of humanity's journey to the stars."
    },
    {
      title: "Workshops",
      description: "Fun, interactive workshops for all ages, including telescope making, amateur rocketry, and coding for space exploration. Perfect for families and aspiring young scientists."
    },
    {
      title: "Guest Lectures",
      description: "Engage with industry leaders and scientists in thought-provoking discussions on the future of space exploration, the search for extraterrestrial life and the role of Artificial Intelligence in Space Missions."
    }
  ];

  return (
    <section id="event-tasks-section" className="py-20 md:py-32 px-6 relative">
      <div className="max-w-7xl mx-auto">
        {/* Section Title */}
        <h2 className="font-montserrat font-bold text-4xl md:text-5xl lg:text-6xl text-foreground text-center mb-16 text-glow">
          Event Schedule & Tracks
        </h2>

        {/* Task Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {events.map((event, index) => (
            <TaskCard
              key={index}
              title={event.title}
              description={event.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default EventTasksSection;