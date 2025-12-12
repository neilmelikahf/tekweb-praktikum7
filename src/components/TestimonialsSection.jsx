import React from 'react';

const TestimonialsSection = () => {
  const testimonials = [
    {
      name: 'Budi Santoso',
      role: 'Mahasiswa Sistem Informasi',
      text: 'Kolaborasi antar disiplin ilmu di sini luar biasa. Saya belajar banyak hal dari teman-teman dan jurusan lain',
      avatar: 'https://i.pravatar.cc/150?img=1'
    },
    {
      name: 'Budi Santoso',
      role: 'Mahasiswa Sistem Informasi',
      text: 'Kolaborasi antar disiplin ilmu di sini luar biasa. Saya belajar banyak hal dari teman-teman dan jurusan lain',
      avatar: 'https://i.pravatar.cc/150?img=5'
    },
    {
      name: 'Budi Santoso',
      role: 'Mahasiswa Sistem Informasi',
      text: 'Kolaborasi antar disiplin ilmu di sini luar biasa. Saya belajar banyak hal dari teman-teman dan jurusan lain',
      avatar: 'https://i.pravatar.cc/150?img=3'
    },
    {
      name: 'Budi Santoso',
      role: 'Mahasiswa Sistem Informasi',
      text: 'Kolaborasi antar disiplin ilmu di sini luar biasa. Saya belajar banyak hal dari teman-teman dan jurusan lain',
      avatar: 'https://i.pravatar.cc/150?img=8'
    },
    {
      name: 'Budi Santoso',
      role: 'Mahasiswa Sistem Informasi',
      text: 'Kolaborasi antar disiplin ilmu di sini luar biasa. Saya belajar banyak hal dari teman-teman dan jurusan lain',
      avatar: 'https://i.pravatar.cc/150?img=9'
    },
    {
      name: 'Budi Santoso',
      role: 'Mahasiswa Sistem Informasi',
      text: 'Kolaborasi antar disiplin ilmu di sini luar biasa. Saya belajar banyak hal dari teman-teman dan jurusan lain',
      avatar: 'https://i.pravatar.cc/150?img=12'
    }
  ];

  return (
    <section className="py-20 px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <div 
              key={index} 
              className="bg-white p-8 rounded-3xl shadow-lg hover:shadow-xl transition border border-gray-100"
            >
              <div className="flex items-center gap-4 mb-5">
                <img 
                  src={testimonial.avatar} 
                  alt={testimonial.name}
                  className="w-14 h-14 rounded-full object-cover"
                />
                <div>
                  <p className="font-bold text-gray-900 text-lg">{testimonial.name}</p>
                  <p className="text-sm text-blue-600">{testimonial.role}</p>
                </div>
              </div>
              <p className="text-gray-700 leading-relaxed">
                {testimonial.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;