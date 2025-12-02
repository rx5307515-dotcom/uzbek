import { Code, Palette, Smartphone, Database, Cloud, BarChart } from 'lucide-react';

export function Services() {
  const services = [
    {
      icon: Code,
      title: 'Web Development',
      description: 'Custom web applications built with modern frameworks and best practices.',
      features: ['React & Vue', 'API Integration', 'Responsive Design'],
    },
    {
      icon: Palette,
      title: 'UI/UX Design',
      description: 'Beautiful, intuitive interfaces that users love and remember.',
      features: ['User Research', 'Prototyping', 'Brand Identity'],
    },
    {
      icon: Smartphone,
      title: 'Mobile Apps',
      description: 'Native and cross-platform mobile applications for iOS and Android.',
      features: ['React Native', 'Flutter', 'App Store Optimization'],
    },
    {
      icon: Database,
      title: 'Backend Systems',
      description: 'Robust, scalable server infrastructure and database architecture.',
      features: ['Microservices', 'API Design', 'Database Optimization'],
    },
    {
      icon: Cloud,
      title: 'Cloud Solutions',
      description: 'Deploy and manage your applications in the cloud with confidence.',
      features: ['AWS & Azure', 'DevOps', 'Auto-scaling'],
    },
    {
      icon: BarChart,
      title: 'Analytics',
      description: 'Data-driven insights to make informed business decisions.',
      features: ['Real-time Tracking', 'Custom Reports', 'Predictive Analysis'],
    },
  ];

  return (
    <section className="py-32 relative bg-gradient-to-b from-slate-950 to-slate-900">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Our <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">Services</span>
          </h2>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto">
            Comprehensive solutions tailored to your unique business needs.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="group p-8 bg-slate-950 rounded-2xl border border-slate-800 hover:border-cyan-500/50 transition-all hover:shadow-xl hover:shadow-cyan-500/10"
              >
                <div className="w-16 h-16 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Icon size={32} className="text-white" />
                </div>
                <h3 className="text-2xl font-semibold mb-3">{service.title}</h3>
                <p className="text-slate-400 mb-6 leading-relaxed">{service.description}</p>
                <ul className="space-y-2">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="text-sm text-slate-500 flex items-center gap-2">
                      <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
