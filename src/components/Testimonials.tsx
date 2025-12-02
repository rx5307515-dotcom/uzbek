import { Star, Quote } from 'lucide-react';

export function Testimonials() {
  const testimonials = [
    {
      name: 'Sarah Chen',
      role: 'CEO, TechVision',
      content: 'Elite transformed our entire digital infrastructure. Their expertise and dedication to excellence is unmatched.',
      rating: 5,
    },
    {
      name: 'Michael Rodriguez',
      role: 'Founder, StartupHub',
      content: 'Working with Elite was a game-changer. They delivered beyond our expectations and on time.',
      rating: 5,
    },
    {
      name: 'Emily Watson',
      role: 'CTO, DataFlow',
      content: 'The level of professionalism and technical skill is outstanding. Elite is our go-to partner for all projects.',
      rating: 5,
    },
  ];

  return (
    <section className="py-32 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Trusted by <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">Industry Leaders</span>
          </h2>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto">
            See what our clients say about their experience working with us.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="p-8 bg-slate-900/50 backdrop-blur-sm rounded-2xl border border-slate-800 hover:border-cyan-500/30 transition-all relative"
            >
              <Quote size={40} className="text-cyan-500/20 absolute top-8 right-8" />

              <div className="flex gap-1 mb-6">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star key={i} size={18} className="fill-cyan-400 text-cyan-400" />
                ))}
              </div>

              <p className="text-slate-300 mb-8 leading-relaxed relative z-10">
                "{testimonial.content}"
              </p>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full flex items-center justify-center text-white font-semibold">
                  {testimonial.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <div className="font-semibold text-white">{testimonial.name}</div>
                  <div className="text-sm text-slate-500">{testimonial.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
