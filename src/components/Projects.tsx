const Projects = () => {
  const projects = [
    {
      title: "Increasing Flutter's customer base",
      technologies: "Market Analysis, Strategy Development",
      description: [
        "Led Blue Ocean market expansion strategy for Flutter's Paddy Power, analyzing 5+ competitors and 100+ surveys to identify sub-15% female users and propose initiatives projected to increase engagement 25–30%"
      ]
    }
  ];

  return (
    <section id="projects" className="py-20 bg-gray-800">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Projects
          </h2>
          <div className="w-20 h-1 bg-blue-500 mx-auto mb-8"></div>
        </div>

        <div className="max-w-4xl mx-auto space-y-8">
          {projects.map((project, index) => (
            <div key={index} className="bg-gray-700/50 backdrop-blur-sm rounded-lg p-8 border border-gray-600/30 hover:border-blue-400/50 transition-colors">
              <div className="mb-6">
                <h3 className="text-2xl font-bold text-blue-400 mb-2">
                  {project.title}
                </h3>
                <div className="flex flex-wrap gap-2 mt-3">
                  {project.technologies.split(', ').map((tech, techIndex) => (
                    <span 
                      key={techIndex}
                      className="inline-flex items-center px-3 py-1 rounded-md text-sm bg-blue-600/10 text-blue-400 border border-blue-500/20"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                {project.description.map((desc, idx) => (
                  <div key={idx} className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-blue-400 rounded-full mt-2 flex-shrink-0"></div>
                    <p className="text-gray-300 leading-relaxed">
                      {desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;

