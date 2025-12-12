import React from 'react';

const ActivitiesSection = () => {
  const activities = [
    { 
      icon: '💬', 
      title: 'Career Talks', 
      description: 'Sesi sharing dari praktisi industri dan alumni sukses',
      color: 'bg-yellow-100' 
    },
    { 
      icon: '📚', 
      title: 'Extra Classes', 
      description: 'Kelas tambahan skill development dan workshop teknis',
      color: 'bg-green-100' 
    },
    { 
      icon: '</>', 
      title: 'Project Work', 
      description: 'Mengerjakan project nyata dengan bimbingan mentor',
      color: 'bg-blue-100' 
    },
    { 
      icon: '👥', 
      title: 'Mentoring', 
      description: 'Sesi konsultasi personal dengan mentor berpengalaman',
      color: 'bg-pink-100' 
    }
  ];

  return (
    <section className="py-20 px-8 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-6">
          {activities.map((activity, index) => (
            <div 
              key={index} 
              className={`${activity.color} p-8 rounded-3xl`}
            >
              <div className="text-4xl mb-4">{activity.icon}</div>
              <h3 className="text-xl font-bold mb-3 text-gray-900">{activity.title}</h3>
              <p className="text-sm text-gray-700 leading-relaxed">
                {activity.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ActivitiesSection;