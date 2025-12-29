const Experience = () => {
  const experiences = [
    {
      title: "Business Process Analyst",
      company: "ReaDI Watch",
      location: "Dublin, Ireland",
      duration: "Jun 2024 – Aug 2024",
      responsibilities: [
        "Delivered GTM strategy with executive leadership, driving digital transformation that boosted acquisition 13%",
        "Built Power BI KPI dashboards and led cross-functional requirements, driving a 5% churn reduction"
      ]
    },
    {
      title: "Business Process Analyst",
      company: "Qualtrics",
      location: "Dublin, Ireland",
      duration: "Feb 2024 – Apr 2024",
      responsibilities: [
        "Developed technology transformation strategies integrating GenAI into Pre-Sales with governance models, projecting 20% efficiency gains and 35% reduction in manual workload",
        "Delivered data-driven business cases and technology roadmaps for 5+ initiatives, accelerating investment decisions and aligning 100% of initiatives with client strategic objectives",
        "Bridged stakeholders and developers across global teams, resolving 30+ operational issues and reducing delivery delays by 25% within a matrixed operating environment"
      ]
    },
    {
      title: "Software Implementation Consultant",
      company: "WFX",
      location: "Delhi, India",
      duration: "Jun 2021 – Jun 2023",
      responsibilities: [
        "Led 40+ EU digital transformation projects for high-value clients, increasing platform adoption and retention while ensuring on-time delivery across complex portfolios",
        "Translated 100+ business objectives into compliant functional requirements, reducing implementation errors by 5% and improving solution alignment with client needs",
        "Served as primary client liaison, resolving 1,000+ support tickets, delivering 100+ workshops, and a 98% CSAT score",
        "Executed Agile delivery using JIRA, UAT, and sprint planning, cutting post-launch issues by 50% and accelerating development cycles with 15+ feature documents"
      ]
    }
  ];

  return (
    <section id="experience" className="py-20 bg-gray-900">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Experience
          </h2>
          <div className="w-20 h-1 bg-blue-500 mx-auto mb-8"></div>
        </div>

        <div className="max-w-5xl mx-auto space-y-8">
          {experiences.map((exp, index) => (
            <div key={index} className="bg-gray-800/50 backdrop-blur-sm rounded-lg p-8 border border-gray-700/30 hover:border-blue-400/50 transition-colors">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
                <div>
                  <h3 className="text-2xl font-bold text-white mb-2">
                    {exp.title}
                  </h3>
                  <h4 className="text-xl text-blue-400 mb-2">
                    {exp.company}
                  </h4>
                  <p className="text-gray-400">
                    {exp.duration} | {exp.location}
                  </p>
                </div>
              </div>

              <h4 className="text-lg font-semibold text-white mb-6">
                Key Responsibilities & Achievements:
              </h4>

              <div className="space-y-4">
                {exp.responsibilities.map((responsibility, idx) => (
                  <div key={idx} className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-blue-400 rounded-full mt-2 flex-shrink-0"></div>
                    <p className="text-gray-300 leading-relaxed">
                      {responsibility}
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

export default Experience;