import { Code2, Lightbulb, Rocket, Users } from "lucide-react";

const highlights = [
  {
    icon: Code2,
    title: "Clean Code",
    description:
      "Writing maintainable, scalable code that stands the test of time.",
  },
  {
    icon: Rocket,
    title: "Performance",
    description:
      "Optimizing for speed and delivering lightning-fast user experiences.",
  },
  {
    icon: Users,
    title: "Collaboration",
    description: "Working closely with teams to bring ideas to life.",
  },
  {
    icon: Lightbulb,
    title: "Innovation",
    description:
      "Staying ahead with the latest technologies and best practices.",
  },
];

export const About = () => {
  return (
    <section id="about" className="py-32 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Column */}
          <div className="space-y-8">
            <div className="animate-fade-in">
              <span className="text-teal-500 text-sm font-medium tracking-wider uppercase">
                About Me
              </span>
            </div>

            <h2 className="text-4xl md:text-5xl font-bold leading-tight animate-fade-in animation-delay-100 text-teal-500">
              Building the future,
              <span className="font-serif italic font-normal text-white">
                {" "}
                one component at a time.
              </span>
            </h2>

            <div className="space-y-4 text-slate-400 animate-fade-in animation-delay-200">
              <p>
               I'm a passionate B.Tech Computer Science student with a strong interest in software development and problem-solving. My journey into programming began with a curiosity about how modern web applications work, and it has grown into a passion for building responsive, scalable, and user-friendly digital experiences.
              </p>
              <p>
               I enjoy working with the MERN stack, particularly React, Node.js, Express.js, and MongoDB, while continuously strengthening my foundation in Data Structures & Algorithms . Through academic and personal projects, I strive to write clean, maintainable code and create applications that solve real-world problems.
              </p>
              <p>
               Beyond coding, I'm always exploring new technologies, improving my development skills, and challenging myself with coding problems. As an aspiring Software Developer, I'm eager to learn, collaborate, and contribute to impactful projects while growing into a well-rounded engineer.
              </p>
            </div>

            <div className="glass rounded-2xl p-6 glow-border animate-fade-in animation-delay-300">
              <p className="text-lg font-medium italic text-gray-100">
                "My mission is to learn continuously, build meaningful software, and create digital experiences that make a positive impact."
              </p>
            </div>
          </div>

          {/* Right Column - Hilights */}
          <div className="grid sm:grid-cols-2 gap-6">
            {highlights.map((item, idx) => (
              <div
                key={idx}
                className="glass p-6 rounded-2xl animate-fade-in"
                style={{ animationDelay: `${(idx + 1) * 100}ms` }}
              >
                <div className="w-12 h-12 rounded-xl bg-teal-500/10 flex items-center justify-center mb-4 hover:bg-teal-500/20">
                  <item.icon className="w-6 h-6 text-teal-500" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                <p className="text-sm text-slate-400">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};