const PositionsOfResponsibility = () => {
  const positions = [
    "Placement Committee Member, GLIM - Chennai",
    "Project Bid strategy lead at Jio bp for Chennai - Bangalore Expressway",
    "College badminton team Captain (UG & PG)",
    "Team lead - Karma Yoga, CSR initiative of GLIM - Chennai"
  ];

  return (
    <section id="positions" className="py-20 bg-gray-800">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Positions of Responsibility
          </h2>
          <div className="w-20 h-1 bg-blue-500 mx-auto mb-8"></div>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="bg-gray-700/50 backdrop-blur-sm rounded-lg p-8 border border-gray-600/30">
            <div className="grid md:grid-cols-2 gap-6">
              {positions.map((position, index) => (
                <div 
                  key={index} 
                  className="flex items-start space-x-3 bg-gray-600/20 rounded-lg p-4 border border-gray-500/20 hover:border-blue-400/50 transition-colors"
                >
                  <div className="w-2 h-2 bg-blue-400 rounded-full mt-2 flex-shrink-0"></div>
                  <p className="text-gray-300 leading-relaxed">
                    {position}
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

export default PositionsOfResponsibility;

