const experiences = [
  {
    period: " June 2026 — Present",
    role: "Web development Intern",
    company: "Smartest Software Solutions.",
    description:
      "Develop and maintain web applications , Build frontend features using React.js and Next.js , Develokp backend APIs  using Node.js and Express.js.",
    technologies: ["React", "TypeScript", "Next.js", "javaScript(ES6+)", "Node.js","Express.js",],
    current: true,
  },
  {
    period: "2023 — 2027",
    role: "Engineering Student",
    company: "AKTU",
    description:
      "Computer Science undergraduate with a keen interest in full-stack web development and software engineering. Dedicated to learning new technologies, solving real-world problems, and building impactful applications through practical experience..",
    technologies: ["CN", "DBMS", "OOPs", "DAA","OS","Software Engineering"],
    current: false,
  },
//   {
//     period: "2019 — 2020",
//     role: "Junior Developer",
//     company: "StartUp Labs",
//     description:
//       "Contributed to the development of a SaaS platform from MVP to production. Collaborated with designers to implement pixel-perfect UI components.",
//     technologies: ["React", "Node.js", "MongoDB", "AWS"],
//     current: false,
//   },
//   {
//     period: "2018 — 2019",
//     role: "Freelance Developer",
//     company: "Self-Employed",
//     description:
//       "Delivered custom web solutions for small businesses and startups. Built 15+ websites and applications, handling everything from design to deployment.",
//     technologies: ["JavaScript", "PHP", "WordPress", "MySQL"],
//     current: false,
//   },
];

export const Experience = () => {
  return (
    <section id="experience" className="py-32 relative overflow-hidden">
      <div
        className="absolute top-1/2 left-1/4 w-96
       h-96 bg-teal-500/5 rounded-full blur-3xl -translate-y-1/2"
      />

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl mb-16 text-center md:text-left">
          <span
            className="text-teal-500 text-sm
           font-medium tracking-wider uppercase animate-fade-in"
          >
            Career Journey
          </span>
          <h2
            className="text-4xl md:text-5xl font-bold
           mt-4 mb-6 animate-fade-in animation-delay-100
            text-teal-500"
          >
            Creating and{" "}
            <span className="font-serif italic font-normal text-white">
              {" "}
              Learning.
            </span>
          </h2>

          <p
            className="text-slate-400
           animate-fade-in animation-delay-200"
          >
           Beginning my journey in technology, learning, building, and growing every day.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          <div className="timeline-glow absolute left-0 md:left-1/2 top-0 bottom-0 w-0.5 bg-linear-to-b from-teal-500/70 via-teal-500/30 to-transparent md:-translate-x-1/2 shadow-[0_0_25px_rgba(32,178,166,0.8)]" />

          {/* Experience Items */}
          <div className="space-y-12">
            {experiences.map((exp, idx) => (
              <div
                key={idx}
                className="relative grid gap-8 animate-fade-in md:grid-cols-2"
                style={{ animationDelay: `${(idx + 1) * 150}ms` }}
              >
                {/* Timeline Dot */}
                <div className="absolute left-0 md:left-1/2 top-0 w-3 h-3 bg-teal-500 rounded-full -translate-x-1/2 ring-4 ring-gray-950 z-10">
                  {exp.current && (
                    <span className="absolute inset-0 rounded-full bg-teal-500 animate-ping opacity-75" />
                  )}
                </div>

                {/* Content */}
                <div
                  className={`pl-8 md:pl-0 ${
                    idx === 0
                      ? "lg:col-start-1 lg:pr-16 lg:text-left"
                      : idx % 2 === 0
                        ? "lg:col-start-1 lg:pr-16 lg:text-right"
                        : "lg:col-start-2 lg:pl-16"
                  }`}
                >
                  <div
                    className={`glass p-6 rounded-2xl border border-teal-500/30 hover:border-teal-500/50 transition-all duration-500`}
                  >
                    <span className="text-sm text-teal-500 font-medium">
                      {exp.period}
                    </span>
                    <h3 className="text-xl font-semibold mt-2">{exp.role}</h3>
                    <p className="text-slate-400">{exp.company}</p>
                    <p className="text-sm text-slate-400 mt-4">
                      {exp.description}
                    </p>
                    <div
                      className={`flex flex-wrap gap-2 mt-4 ${
                        idx === 0 || idx % 2 === 0 ? "lg:justify-end" : ""
                      }`}
                    >
                      {exp.technologies.map((tech, techIdx) => (
                        <span
                          key={techIdx}
                          className="px-3 py-1 bg-slate-900 text-xs rounded-full text-slate-400"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};