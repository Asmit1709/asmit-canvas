import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

interface SkillItem {
  name: string;
  icon: string;
}

interface SkillSliderProps {
  title: string;
  items: SkillItem[];
}

const SkillSlider = ({ title, items }: SkillSliderProps) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const scrollAmount = direction === "left" ? -300 : 300;
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };

  // Duplicate items for infinite scroll effect
  const duplicatedItems = [...items, ...items];

  return (
    <div className="mb-12">
      <h3 className="text-2xl font-semibold mb-6 text-center bg-gradient-to-r from-purple to-blue bg-clip-text text-transparent">
        {title}
      </h3>
      
      <div className="relative group">
        <Button
          variant="ghost"
          size="icon"
          className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-background/80 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity"
          onClick={() => scroll("left")}
        >
          <ChevronLeft className="w-5 h-5" />
        </Button>

        <div
          ref={scrollRef}
          className="flex gap-6 overflow-x-auto scrollbar-hide scroll-smooth px-4"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {duplicatedItems.map((item, index) => (
            <div
              key={`${item.name}-${index}`}
              className="flex-shrink-0 w-40 h-40 bg-card rounded-3xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 hover:-translate-y-2 flex flex-col items-center justify-center gap-4 group/item"
            >
              <div className="text-5xl group-hover/item:scale-110 transition-transform duration-300">
                {item.icon}
              </div>
              <div className="text-sm font-medium text-center px-2">{item.name}</div>
            </div>
          ))}
        </div>

        <Button
          variant="ghost"
          size="icon"
          className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-background/80 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity"
          onClick={() => scroll("right")}
        >
          <ChevronRight className="w-5 h-5" />
        </Button>
      </div>
    </div>
  );
};

export const Skills = () => {
  const languages: SkillItem[] = [
    { name: "Python", icon: "🐍" },
    { name: "C++", icon: "⚡" },
    { name: "JavaScript", icon: "💛" },
    { name: "HTML", icon: "🌐" },
    { name: "CSS", icon: "🎨" },
  ];

  const frameworks: SkillItem[] = [
    { name: "React.js", icon: "⚛️" },
    { name: "Node.js", icon: "🟢" },
    { name: "Flutter", icon: "📱" },
    { name: "TensorFlow", icon: "🧠" },
    { name: "PyTorch", icon: "🔥" },
    { name: "Scikit-learn", icon: "📊" },
  ];

  const tools: SkillItem[] = [
    { name: "MySQL", icon: "🗄️" },
    { name: "Git", icon: "📦" },
    { name: "VS Code", icon: "💻" },
    { name: "Streamlit", icon: "🚀" },
    { name: "Tableau", icon: "📊" },
    { name: "Power BI", icon: "📈" },
  ];

  const csCore: SkillItem[] = [
    { name: "DSA", icon: "🔢" },
    { name: "OOP", icon: "🏗️" },
    { name: "DBMS", icon: "💾" },
    { name: "OS", icon: "🖥️" },
    { name: "System Design", icon: "⚙️" },
  ];

  return (
    <section id="skills" className="py-20 px-4 bg-background">
      <div className="container mx-auto max-w-7xl">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-purple to-blue bg-clip-text text-transparent animate-fade-in">
          Skills & Expertise
        </h2>

        <SkillSlider title="Languages" items={languages} />
        <SkillSlider title="Frameworks & Libraries" items={frameworks} />
        <SkillSlider title="Tools & Technologies" items={tools} />
        <SkillSlider title="Computer Science Core" items={csCore} />
      </div>

      <style>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </section>
  );
};
