import { TrendingUp, Database, BarChart, Users } from 'lucide-react';

const About = () => {
  const expertiseCategories = [
    {
      title: "Product & Implementation",
      icon: TrendingUp,
      skills: [
        'Digital Transformation',
        'Customer Success',
        'Software Implementation'
      ]
    },
    {
      title: "Program & Delivery",
      icon: Database,
      skills: [
        'Project Planning',
        'Project Coordination',
        'Risk and Issue Tracking',
        'Agile/Scrum',
        'Lean Management'
      ]
    },
    {
      title: "Data & Tools",
      icon: BarChart,
      skills: [
        'SQL',
        'Postman APIs',
        'Power BI',
        'JIRA',
        'NetSuite ERP',
        'Google Sheets',
        'Excel',
        'Confluence'
      ]
    },
    {
      title: "Stakeholder & Collaboration",
      icon: Users,
      skills: [
        'Engineering Coordination',
        'Client Engagement',
        'Change Management',
        'Communication',
        'Problem Solving',
        'Stakeholder Alignment',
        'Adaptability'
      ]
    }
  ];

  return (
    <section id="about" className="py-20 bg-gray-800">
      <div className="container mx-auto px-6">

        {/* Areas of Expertise by Category */}
        <div className="max-w-6xl mx-auto mb-16">
          <h3 className="text-2xl font-semibold text-white mb-8 text-center">
            Areas of Expertise
          </h3>
          <div className="grid lg:grid-cols-2 gap-8">
            {expertiseCategories.map((category, index) => (
              <div key={index} className="group bg-gradient-to-br from-gray-700/60 to-gray-800/40 backdrop-blur-sm rounded-xl p-6 border border-gray-600/30 hover:border-blue-400/50 transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/10 hover:-translate-y-1">
                <div className="text-center mb-6">
                  <div className="w-12 h-12 bg-blue-500/20 rounded-xl flex items-center justify-center mx-auto mb-3 group-hover:bg-blue-500/30 transition-colors">
                    <category.icon className="w-6 h-6 text-blue-400" />
                  </div>
                  <h4 className="text-lg font-semibold text-blue-400 group-hover:text-blue-300 transition-colors">
                    {category.title}
                  </h4>
                </div>
                <div className="space-y-3">
                  {category.skills.map((skill, skillIndex) => (
                    <div
                      key={skillIndex}
                      className="bg-gray-600/20 rounded-lg p-3 border border-gray-500/10 hover:bg-gray-600/30 hover:border-blue-400/30 transition-all duration-200 hover:scale-[1.02]"
                    >
                      <span className="text-gray-300 text-sm font-medium">{skill}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Professional Summary */}
        <div className="max-w-4xl mx-auto mb-16">
          <h3 className="text-2xl font-semibold text-white text-center mb-8">
            Professional Summary
          </h3>
          <div className="bg-gray-700/50 backdrop-blur-sm rounded-lg p-8 border border-gray-600/30">
            <p className="text-gray-300 leading-relaxed text-lg">
              Strategic, solutions-driven professional with 3+ years delivering 40+ technology transformation and software implementation initiatives in SaaS. Certified Scrum Master skilled in Agile delivery, stakeholder management, and aligning business and IT objectives. Known for translating complex technical concepts into strategies that drive efficiency and strong client outcomes.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;