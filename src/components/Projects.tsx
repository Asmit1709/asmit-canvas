import { useRef } from "react";
import { ChevronLeft, ChevronRight, Github } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Project {
  title: string;
  description: string;
  highlights: string[];
  github: string;
}

const projects: Project[] = [
  {
    title: "ARGUS — Deepfake Detection System",
    description: "Hybrid CNN + GAN model for detecting deepfake videos",
    highlights: [
      "73% detection accuracy",
      "20% reduction in false positives",
      "35% faster inference",
    ],
    github: "https://github.com/Asmit1709",
  },
  {
    title: "Real Estate Price Prediction",
    description: "ML-powered price prediction for real estate properties",
    highlights: [
      "Achieved 85% accuracy",
      "Optimized training by 30+ hours",
      "Regression-based ML model",
    ],
    github: "https://github.com/Asmit1709",
  },
  {
    title: "Course Analyzer (NLP Recommendation)",
    description: "NLP-based course recommendation system",
    highlights: [
      "Helps 200+ students",
      "Reduced search time by 40%",
      "Sentiment-boosted suggestions",
    ],
    github: "https://github.com/Asmit1709",
  },
];

export const Projects = () => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const scrollAmount = direction === "left" ? -400 : 400;
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };

  return (
    <section id="projects" className="py-20 px-4 bg-muted/50">
      <div className="container mx-auto max-w-7xl">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-purple to-blue bg-clip-text text-transparent animate-fade-in">
          Featured Projects
        </h2>

        <div className="relative group">
          <Button
            variant="ghost"
            size="icon"
            className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-background/80 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity"
            onClick={() => scroll("left")}
          >
            <ChevronLeft className="w-6 h-6" />
          </Button>

          <div
            ref={scrollRef}
            className="flex gap-8 overflow-x-auto scrollbar-hide scroll-smooth px-4 pb-4"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {projects.map((project, index) => (
              <div
                key={index}
                className="flex-shrink-0 w-[400px] bg-card rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 hover:scale-105 hover:-translate-y-2 p-8 border-2 border-transparent hover:border-purple/30 group/card"
              >
                <h3 className="text-2xl font-bold mb-4 bg-gradient-to-r from-purple to-blue bg-clip-text text-transparent">
                  {project.title}
                </h3>
                
                <p className="text-muted-foreground mb-6">{project.description}</p>

                <ul className="space-y-2 mb-8">
                  {project.highlights.map((highlight, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm">
                      <div className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-purple to-blue" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>

                <Button
                  className="w-full bg-gradient-to-r from-purple to-blue hover:shadow-lg hover:shadow-purple/50 transition-all duration-300 group-hover/card:scale-105"
                  onClick={() => window.open(project.github, "_blank")}
                >
                  <Github className="w-4 h-4 mr-2" />
                  View on GitHub
                </Button>
              </div>
            ))}
          </div>

          <Button
            variant="ghost"
            size="icon"
            className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-background/80 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity"
            onClick={() => scroll("right")}
          >
            <ChevronRight className="w-6 h-6" />
          </Button>
        </div>
      </div>

      <style>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </section>
  );
};
