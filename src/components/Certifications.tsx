import { Award } from "lucide-react";

interface Certification {
  name: string;
  issuer: string;
}

const certifications: Certification[] = [
  { name: "IBM Data Science", issuer: "IBM" },
  { name: "Python Programming", issuer: "Infosys" },
  { name: "JavaScript Essentials", issuer: "Infosys" },
  { name: "Data Structures in C++", issuer: "Coding Ninjas" },
  { name: "Data Visualization", issuer: "Coursera" },
];

export const Certifications = () => {
  return (
    <section id="certifications" className="py-20 px-4 bg-background">
      <div className="container mx-auto max-w-6xl">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-purple to-blue bg-clip-text text-transparent animate-fade-in">
          Certifications
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certifications.map((cert, index) => (
            <div
              key={index}
              className="group relative bg-card rounded-3xl p-6 shadow-lg hover:shadow-2xl transition-all duration-500 hover:scale-105 hover:-translate-y-2 border-2 border-transparent hover:border-purple/30 overflow-hidden"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-purple/10 to-blue/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="relative z-10">
                <div className="w-16 h-16 mb-4 bg-gradient-to-br from-purple to-blue rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                  <Award className="w-8 h-8 text-white" />
                </div>
                
                <h3 className="text-xl font-semibold mb-2">{cert.name}</h3>
                <p className="text-muted-foreground text-sm">{cert.issuer}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
