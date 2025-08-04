interface TaskCardProps {
  title: string;
  description: string;
}

const TaskCard = ({ title, description }: TaskCardProps) => {
  return (
    <div className="bg-card/95 backdrop-blur-sm border border-border rounded-2xl p-8 shadow-card hover:shadow-cosmic transition-all duration-300 hover:-translate-y-2 group">
      <h3 className="font-orbitron font-bold text-xl md:text-2xl text-card-foreground mb-6 group-hover:text-accent-blue transition-colors duration-300">
        {title}
      </h3>
      <p className="font-lato text-muted-foreground leading-relaxed text-base md:text-lg">
        {description}
      </p>
    </div>
  );
};

export default TaskCard;