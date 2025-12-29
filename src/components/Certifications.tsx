const Certifications = () => {
  const certifications = [
    {
      name: "Certified Scrum Master",
      issuer: "Scrum Alliance",
      year: "2023 – 2024"
    },
    {
      name: "Foundations of Project Management",
      issuer: "Google",
      year: "2025"
    }
  ];

  return (
    <section id="certifications" className="py-20 bg-gray-900">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Certifications
          </h2>
          <div className="w-20 h-1 bg-blue-500 mx-auto mb-8"></div>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="bg-gray-800/50 backdrop-blur-sm rounded-lg p-8 border border-gray-700/30">
            <div className="grid md:grid-cols-2 gap-6">
              {certifications.map((cert, index) => (
                <div 
                  key={index} 
                  className="bg-gray-700/30 rounded-lg p-6 border border-gray-600/20 hover:border-blue-400/50 transition-colors"
                >
                  <h3 className="text-lg font-semibold text-blue-400 mb-2">
                    {cert.name}
                  </h3>
                  <p className="text-gray-300 mb-1">
                    {cert.issuer}
                  </p>
                  <p className="text-sm text-gray-400">
                    {cert.year}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Certifications;

