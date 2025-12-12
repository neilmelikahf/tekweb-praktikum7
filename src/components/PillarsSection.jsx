import React from 'react';

const PillarsSection = () => {
  const pillars = [
    {
      title: 'Ideation',
      description: 'Mengembangkan ide-ide kreatif dan inovatif melalui brainstorming dan workshop ideation yang terstruktur.',
      color: 'bg-yellow-100',
      icon: '💡'
    },
    {
      title: 'Creation',
      description: 'Mewujudkan ide menjadi karya nyata dengan dukungan tools dan teknologi terkini.',
      color: 'bg-green-100',
      icon: '✏️'
    },
    {
      title: 'Collaboration',
      description: 'Bekerja sama dalam tim multidisiplin untuk menciptakan solusi yang komprehensif.',
      color: 'bg-blue-100',
      icon: '👥'
    },
    {
      title: 'Guidance & Support',
      description: 'Mendapat bimbingan dari mentor berpengalaman dan akses ke berbagai resources pembelajaran.',
      color: 'bg-pink-100',
      icon: '🎓'
    }
  ];

  return (
    <section className="py-20 px-8 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-semibold text-center mb-4 text-gray-900">
        Empat Pilar <span style={{ color: "#185EA6" }} className="font-semibold">Ruang Ekspresi</span>
        </h2>


        <p className="text-center text-gray-600 mb-16 max-w-2xl mx-auto font-normal">
          Komprehensif yang dirancang untuk mengembangkan potensi kreatif mahasiswa melalui pendekatan holistik
        </p>
        
        <div className="grid md:grid-cols-4 gap-6">
          {pillars.map((pillar, index) => (
            <div 
              key={index} 
              className={`${pillar.color} p-8 rounded-3xl text-center`}
            >
              <div className="text-5xl mb-4">{pillar.icon}</div>
              <h3 className="text-xl font-semibold mb-4 text-gray-900">{pillar.title}</h3>
              <p className="text-sm text-gray-700 leading-relaxed font-normal">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PillarsSection;
