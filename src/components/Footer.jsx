import React from 'react';

const Footer = () => {
  return (
    <footer
      className="text-white py-12 px-6 relative"
      style={{ backgroundColor: "#185EA6" }}
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img
                src="logo2.svg"
                alt="Ruang Ekspresi Logo"
                className="w-12 h-12 object-contain"
              />
              <div className="flex flex-col leading-tight">
                <span className="text-white text-base font-light tracking-wide">
                  ruang
                </span>
                <span className="text-white text-base font-light tracking-wide">
                  ekspresi
                </span>
              </div>
            </div>

            <p className="text-sm mb-4 leading-relaxed" style={{ color: "#D6E4F5" }}>
              Ruang kolaboratif yang memfasilitasi mahasiswa untuk mengekspresikan
              kreativitas dan mengembangkan potensi mereka
            </p>

            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2">
                <span>📍</span>
                <span style={{ color: "#D6E4F5" }}>
                  Jl. Yogyakarta, Sleman 17832, kab Sleman Special Region of Yogyakarta (DIY)
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span>📞</span>
                <span style={{ color: "#D6E4F5" }}>
                  0274-11920 watssp@ruangekspresi.ac.id
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span>📧</span>
                <span style={{ color: "#D6E4F5" }}>
                  info.ruangekspresi.ac.id
                </span>
              </div>
            </div>
          </div>

          <div>
            <h3 className="font-light mb-4 text-lg text-white">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              {["Home", "About", "Extra Classes", "Project Work", "Testimonials"].map((item) => (
                <li key={item}>
                  <a
                    href={`#${item.toLowerCase()}`}
                    className="transition"
                    style={{ color: "#D6E4F5" }}
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-light mb-4 text-lg text-white">Programs</h3>
            <ul className="space-y-2 text-sm">
              {["Client Talks", "Extra Classes", "Project Work", "Mentoring"].map((item) => (
                <li key={item}>
                  <a href="#" className="transition" style={{ color: "#D6E4F5" }}>
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="absolute left-1/2 -translate-x-1/2 w-screen h-[4px] bg-white opacity-90"></div>

      <div
        className="pt-8 text-center text-sm mt-5"
        style={{
          borderTop: "1px solid #144E88",
          color: "#D6E4F5",
        }}
      >
        <p>© 2025 Ruang Ekspresi | All Rights Reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
