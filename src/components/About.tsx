import { useState, useEffect, useRef } from "react";

interface StatProps {
  end: number;
  label: string;
  suffix?: string;
}

const AnimatedStat = ({ end, label, suffix = "" }: StatProps) => {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    let start = 0;
    const duration = 2000;
    const increment = end / (duration / 16);

    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [isVisible, end]);

  return (
    <div ref={ref} className="text-center p-6 bg-card rounded-3xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
      <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple to-blue bg-clip-text text-transparent">
        {count}{suffix}
      </div>
      <div className="text-sm md:text-base text-muted-foreground mt-2">{label}</div>
    </div>
  );
};

export const About = () => {
  return (
    <section id="about" className="py-20 px-4 bg-muted/50">
      <div className="container mx-auto max-w-6xl">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-6 bg-gradient-to-r from-purple to-blue bg-clip-text text-transparent animate-fade-in">
          About Me
        </h2>
        
        <p className="text-lg md:text-xl text-center text-muted-foreground max-w-3xl mx-auto mb-16 animate-fade-in">
          Computer Science graduate from PSIT Kanpur (2025), passionate about building intelligent, 
          scalable, and user-centric digital solutions. I specialize in full-stack development, 
          machine learning, NLP, and data analytics.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <AnimatedStat end={3} label="Major Projects" suffix="+" />
          <AnimatedStat end={85} label="ML Accuracy Achieved" suffix="%" />
          <AnimatedStat end={200} label="Students Helped" suffix="+" />
          <AnimatedStat end={20} label="False Positives Reduced" suffix="%" />
        </div>
      </div>
    </section>
  );
};
