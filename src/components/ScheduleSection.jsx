import React from "react";

const ScheduleSection = () => {
  return (
    <section className="py-20 px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-4 text-gray-900">
          Jadwal &{" "}
          <span style={{ color: "#185EA6" }} className="font-bold">
            Program Kegiatan
          </span>
        </h2>
        <p className="text-center text-gray-600 mb-16">
          Program terstruktur yang dirancang untuk mengoptimalkan pembelajaran dan pengembangan skill setiap Sabtu
        </p>

        <div className="bg-gray-50 rounded-2xl shadow-sm p-8 mb-10 border border-gray-100">
          <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center justify-center gap-3">
            <svg
              className="w-6 h-6"
              style={{ color: "#185EA6" }}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
              ></path>
            </svg>
            <span style={{ color: "#185EA6" }}>Setiap Sabtu</span>
          </h3>

          <div className="grid md:grid-cols-2 gap-5">
            {/* Sesi Pagi */}
            <div className="bg-gradient-to-r from-yellow-100 to-green-100 p-6 rounded-xl">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                  <svg
                    className="w-6 h-6 text-white"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-1 text-base">Sesi Pagi</h4>
                  <p className="text-sm font-semibold mb-2" style={{ color: "#185EA6" }}>
                    09:00 - 12:00 WIB
                  </p>
                  <p className="text-xs text-gray-700">
                    Workshop, Career Talks, dan Extra Classes Internal
                  </p>
                </div>
              </div>
            </div>

            {/* Sesi Sore */}
            <div className="bg-gradient-to-r from-yellow-100 to-green-100 p-6 rounded-xl">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                  <svg
                    className="w-6 h-6 text-white"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-1 text-base">Sesi Sore</h4>
                  <p className="text-sm font-semibold mb-2" style={{ color: "#185EA6" }}>
                    16:00 - 18:00 WIB
                  </p>
                  <p className="text-xs text-gray-700">
                    Project Work, Mentoring, dan Collaboration Session
                  </p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default ScheduleSection;
