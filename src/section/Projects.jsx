import { ArrowUpRight, Globe } from "lucide-react";
import { AnimatedBorderButton } from "../components/AnimatedBorderButton";
const projects = [
  {
    title: "Weather App",
    description:
      "Developed a weather forecasting application that fetches live weather data based on user-selected locations. Implemented API integration and responsive design to deliver a seamless user experience.",
    image: "/projects/project1.png",
    tags: ["React", "Typescript", "Tailwind","APIs"],
    link: "https://github.com/Adarshanshu/React-Project/tree/main/Material-UI/mini-project",
    github: "https://github.com/Adarshanshu/React-Project/tree/main/Material-UI/mini-project",
  },
  {
    title: "Guess the Number",
    description:
      "Built a fun number guessing game that challenges users to find a randomly generated number within limited attempts. Focused on DOM manipulation, event handling, and JavaScript logic.",
    image: "/projects/project2.png",
    tags: ["React", "Javascript", "DOM manipulation", "Tailwind"],
    link: "https://github.com/Adarshanshu/React-Project/tree/main",
    github: "https://github.com/Adarshanshu/React-Project/tree/main",
  },
  {
    title: "Sliding-Puzzle",
    description:
      "An interactive sliding puzzle game that randomizes tiles and lets users solve the puzzle by moving tiles into the empty space. Features responsive gameplay, move tracking, and win detection..",
    image: "/projects/project3.png",
    tags: ["Javascript", "DOM manipulation", "Styling", "CSS","html"],
    link: " https://adarshanshu.github.io/sliding_Puzzle/ ",
    github: "https://github.com/Adarshanshu/sliding_Puzzle",
  },
  {
    title: "Basic Calculator",
    description:
      "A responsive calculator that performs basic arithmetic operations with real-time calculations and a clean, interactive user interface..",
    image: "/projects/project4.png",
    tags: ["Javascript", "Styling", "CSS", "Logic Building"],
    link: "https://adarshanshu.github.io/Calculator/",
    github: "https://github.com/Adarshanshu/Calculator",
  },
];

export const Projects = () => {
  return (
    <section id="projects" className="py-32 relative overflow-hidden">
      {/* Bg glows */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-teal-500/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 left-0 w-64 h-64 bg-amber-500/5 rounded-full blur-3xl" />
      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mx-auto max-w-3xl mb-16">
          <span className="text-teal-500 text-sm font-medium tracking-wider uppercase animate-fade-in">
            Learning Phase
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6 animate-fade-in animation-delay-100 text-teal-500">
            Projects that i
            <span className="font-serif italic font-normal text-white">
              {" "}
              tried as a beginner.
            </span>
          </h2>
          <p className="text-slate-400 animate-fade-in animation-delay-200">
           From interactive web applications to creative JavaScript projects, here's a glimpse of my development journey.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, idx) => (
            <div
              key={idx}
              className="group glass rounded-2xl overflow-hidden animate-fade-in md:row-span-1"
              style={{ animationDelay: `${(idx + 1) * 100}ms` }}
            >
              {/* Image */}
              <div className="relative overflow-hidden rounded-t-2xl mx-4 mt-4 h-56">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-contain bg-slate-900 transition-transform duration-700 group-hover:scale-105"
                />
                <div
                  className="absolute inset-0 
                bg-linear-to-t from-slate-900 via-slate-900/50
                 to-transparent opacity-60"
                />
                {/* Overlay Links */}
                <div className="absolute inset-0 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <a
                    href={project.link}
                    className="p-3 rounded-full glass hover:bg-teal-500 hover:text-white transition-all"
                  >
                    <ArrowUpRight className="w-5 h-5" />
                  </a>
                  <a
                    href={project.github}
                    className="p-3 rounded-full glass hover:bg-teal-500 hover:text-white transition-all"
                  >
                    <Globe className="w-5 h-5" />
                  </a>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 space-y-4">
                <div className="flex items-start justify-between">
                  <h3 className="text-xl font-semibold group-hover:text-teal-500 transition-colors">
                    {project.title}
                  </h3>
                  <ArrowUpRight
                    className="w-5 h-5 
                  text-slate-400 group-hover:text-teal-500
                   group-hover:translate-x-1 
                   group-hover:-translate-y-1 transition-all"
                  />
                </div>
                <p className="text-slate-400 text-sm">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, tagIdx) => (
                    <span
                      key={tagIdx}
                      className="px-4 py-1.5 rounded-full bg-slate-900 text-xs font-medium border border-slate-800/50 text-slate-400 hover:border-teal-500/50 hover:text-teal-500 transition-all duration-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All CTA */}
        <div className="text-center mt-12 animate-fade-in animation-delay-500">
          <a
            href="https://github.com/Adarshanshu"
            target="_blank"
            rel="noreferrer"
          >
            <AnimatedBorderButton>
              View All Projects
              <ArrowUpRight className="w-5 h-5" />
            </AnimatedBorderButton>
          </a>
        </div>
      </div>
    </section>
  );
};