import React, { useState } from 'react';

const ProjectShowcase = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const projects = [
    {
      category: 'UI/UX Design',
      title: 'Creative Portfolio Platform',
      description: 'Platform showcase karya mahasiswa dengan sistem rating dan feedback komunitas',
      team: [
        { name: 'Budi Santoso', role: 'Frontend Developer', avatar: 'https://i.pravatar.cc/150?img=1' },
        { name: 'Budi Santoso', role: 'Frontend Developer', avatar: 'https://i.pravatar.cc/150?img=2' },
        { name: 'Budi Santoso', role: 'Frontend Developer', avatar: 'https://i.pravatar.cc/150?img=3' }
      ],
      image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&h=600&fit=crop'
    },
    {
      category: 'Web Development',
      title: 'Web Innovation Platform',
      description: 'Proyek pengembangan website dengan fitur kolaborasi realtime antar mahasiswa',
      team: [
        { name: 'Andi Wijaya', role: 'Backend Developer', avatar: 'https://i.pravatar.cc/150?img=4' },
        { name: 'Siti Aminah', role: 'UI Designer', avatar: 'https://i.pravatar.cc/150?img=5' },
        { name: 'Budi Santoso', role: 'QA Tester', avatar: 'https://i.pravatar.cc/150?img=6' }
      ],
      image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&h=600&fit=crop'
    },
    {
      category: 'Mobile Development',
      title: 'Smart Mobile App',
      description: 'Aplikasi mobile modern yang dibuat dengan arsitektur modular dan realtime update',
      team: [
        { name: 'Rina Putri', role: 'Mobile Developer', avatar: 'https://i.pravatar.cc/150?img=7' },
        { name: 'Joko Prasetyo', role: 'UI/UX Designer', avatar: 'https://i.pravatar.cc/150?img=8' },
        { name: 'Budi Santoso', role: 'DevOps', avatar: 'https://i.pravatar.cc/150?img=9' }
      ],
      image: 'https://images.unsplash.com/photo-1603791445824-0050bd436b6d?w=800&h=600&fit=crop'
    }
  ];

  const nextProject = () => {
    setCurrentIndex((prev) => (prev + 1) % projects.length);
  };

  const prevProject = () => {
    setCurrentIndex((prev) => (prev - 1 + projects.length) % projects.length);
  };

  const currentProject = projects[currentIndex];

  return (
    <section className="py-20 px-8 bg-white">
      <div className="max-w-7xl mx-auto">

        {/* TITLE */}
        <h2 className="text-4xl font-bold text-center mb-4 text-gray-900">
          Showcase <span style={{ color: "#185EA6" }}>Student Projects</span>
        </h2>

        <p className="text-center text-gray-600 mb-16">
          Karya-karya inovatif yang telah dihasilkan oleh mahasiswa dalam program Ruang Ekspresi
        </p>

        {/* CARD */}
        <div className="relative bg-pink-50 rounded-3xl shadow-xl p-12">

          <div className="grid md:grid-cols-2 gap-16 items-center">

            {/* LEFT TEXT */}
            <div className="pl-10">

              <span className="inline-block px-5 py-2 bg-blue-100 text-blue-600 rounded-full text-sm font-semibold mb-6">
                {currentProject.category}
              </span>

              <h3 className="text-4xl font-bold mb-6 text-gray-900">
                {currentProject.title}
              </h3>

              <p className="text-gray-600 mb-8 leading-relaxed text-base">
                {currentProject.description}
              </p>

              {/* TEAM */}
              <div className="mb-8">
                <p className="font-bold text-gray-900 mb-4">Tim Pembuat :</p>
                <div className="space-y-4">
                  {currentProject.team.map((member, index) => (
                    <div key={index} className="flex items-center gap-4">
                      <img
                        src={member.avatar}
                        alt={member.name}
                        className="w-12 h-12 rounded-full object-cover"
                      />
                      <div>
                        <p className="font-bold text-gray-900">{member.name}</p>
                        <p className="text-sm text-gray-500">{member.role}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* BUTTON */}
              <button className="bg-blue-600 text-white px-8 py-3 rounded-xl hover:bg-blue-700 transition inline-flex items-center gap-2 font-semibold">
                🔗 <span>Live Demo</span>
              </button>
            </div>

            {/* RIGHT IMAGE */}
            <div className="relative pr-10">
              <img
                src="Frame-4.svg"
                alt="Project showcase"
                className="rounded-3xl shadow-lg w-full border-2 border-pink-300"
              />
            </div>
          </div>

          {/* LEFT ARROW */}
          <button
            onClick={prevProject}
            className="absolute left-6 top-1/2 -translate-y-1/2 w-12 h-12 bg-white rounded-full shadow-md flex items-center justify-center border border-gray-400 hover:bg-gray-100"
          >
            <span className="text-xl">←</span>
          </button>

          {/* RIGHT ARROW */}
          <button
            onClick={nextProject}
            className="absolute right-6 top-1/2 -translate-y-1/2 w-12 h-12 bg-white rounded-full shadow-md flex items-center justify-center border border-gray-400 hover:bg-gray-100"
          >
            <span className="text-xl">→</span>
          </button>

        </div>
      </div>
    </section>
  );
};

export default ProjectShowcase;
