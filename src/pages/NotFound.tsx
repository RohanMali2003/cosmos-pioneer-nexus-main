import { useLocation } from "react-router-dom";
import { useEffect } from "react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname
    );
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="text-center">
        <h1 className="font-orbitron text-6xl font-bold mb-4 text-foreground text-glow">404</h1>
        <p className="font-lato text-xl text-muted-foreground mb-6">Oops! This cosmic page doesn't exist</p>
        <a 
          href="/" 
          className="font-lato text-accent-blue hover:text-accent-purple underline transition-colors duration-300 text-lg"
        >
          Return to Space Axpo Home
        </a>
      </div>
    </div>
  );
};

export default NotFound;
