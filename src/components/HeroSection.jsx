import React from 'react';

const HeroSection = () => {
  return (
    <section className="bg-white py-16 px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center">

          {/* Left Content */}
          <div>
            <h1 className="text-5xl font-bold text-gray-900 mb-8 leading-tight">
              <span style={{ color: "#185EA6" }}>RUANG EKSPRESI :</span> Wadah<br />
              kreatif & Kompetitif<br />
              Mahasiswa
            </h1>

            <div className="flex flex-wrap gap-3">
              <span className="px-6 py-2.5 bg-yellow-200 rounded-full text-sm font-medium text-gray-800">
                Ideation
              </span>
              <span className="px-6 py-2.5 bg-green-200 rounded-full text-sm font-medium text-gray-800">
                Creation
              </span>
              <span className="px-6 py-2.5 bg-blue-200 rounded-full text-sm font-medium text-gray-800">
                Collaboration
              </span>
              <span className="px-6 py-2.5 bg-pink-200 rounded-full text-sm font-medium text-gray-800">
                Guidance & Support
              </span>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative">
            <img
              src="Frame-4.svg"
              alt="Team collaboration"
              className="rounded-3xl shadow-lg w-full"
            />
          </div>

        </div>
      </div>
    </section>
  );
};

export default HeroSection;
