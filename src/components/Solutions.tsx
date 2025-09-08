import React from 'react';
import { Code, Cloud, Smartphone, Shield, BarChart3, Zap } from 'lucide-react';

const Solutions: React.FC = () => {
  const services = [
    {
      icon: Code,
      title: 'Custom Software Development',
      description: 'Tailored solutions built with cutting-edge technologies to meet your unique business requirements.',
      features: ['Web Applications', 'Mobile Apps', 'API Development', 'System Integration'],
    },
    {
      icon: Cloud,
      title: 'Cloud Solutions & Infrastructure',
      description: 'Scalable, secure, and efficient cloud-based solutions to modernize your business operations.',
      features: ['Cloud Migration', 'DevOps & CI/CD', 'Serverless Architecture', 'Infrastructure as Code'],
    },
    {
      icon: Smartphone,
      title: 'Digital Transformation',
      description: 'Comprehensive strategies to digitize and optimize your business processes for the modern era.',
      features: ['Process Automation', 'Digital Strategy', 'Legacy System Modernization', 'Workflow Optimization'],
    },
    {
      icon: Shield,
      title: 'Cybersecurity Solutions',
      description: 'Robust security measures to protect your digital assets and ensure compliance with industry standards.',
      features: ['Security Audits', 'Compliance Management', 'Threat Detection', 'Data Protection'],
    },
    {
      icon: BarChart3,
      title: 'Data Analytics & AI',
      description: 'Harness the power of data and artificial intelligence to drive informed decision-making.',
      features: ['Business Intelligence', 'Predictive Analytics', 'Machine Learning', 'Data Visualization'],
    },
    {
      icon: Zap,
      title: 'Performance Optimization',
      description: 'Enhance the speed, efficiency, and reliability of your existing systems and applications.',
      features: ['Code Optimization', 'Database Tuning', 'System Monitoring', 'Scalability Planning'],
    },
  ];

  return (
    <section id="solutions" className="py-20 bg-white dark:bg-gray-800">
      <div className="container mx-auto px-6">
        {/* Section header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
            Solutions & Services
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
            We provide comprehensive technology solutions designed to accelerate your business growth 
            and drive digital transformation across all industries.
          </p>
        </div>

        {/* Services grid */}
        <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-8 mb-16">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-gray-50 dark:bg-gray-900 rounded-2xl p-8 hover:shadow-2xl transition-all duration-300 group hover:-translate-y-2"
            >
              {/* Icon */}
              <div className="flex items-center justify-center w-16 h-16 bg-blue-700 dark:bg-blue-600 rounded-2xl mb-6 group-hover:scale-110 transition-transform">
                <service.icon className="w-8 h-8 text-white" />
              </div>

              {/* Content */}
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                {service.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mb-6 leading-relaxed">
                {service.description}
              </p>

              {/* Features list */}
              <ul className="space-y-2">
                {service.features.map((feature, featureIndex) => (
                  <li
                    key={featureIndex}
                    className="flex items-center text-sm text-gray-600 dark:text-gray-400"
                  >
                    <div className="w-2 h-2 bg-emerald-500 rounded-full mr-3 flex-shrink-0"></div>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Call to action */}
        <div className="bg-gradient-to-r from-blue-700 to-emerald-600 rounded-3xl p-12 text-center text-white">
          <h3 className="text-3xl font-bold mb-4">Ready to Transform Your Business?</h3>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            Let's discuss how our solutions can help you achieve your goals and drive innovation in your industry.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-blue-700 px-8 py-4 rounded-full font-semibold hover:bg-gray-100 transition-colors shadow-lg">
              Schedule a Consultation
            </button>
            <button className="border-2 border-white text-white px-8 py-4 rounded-full font-semibold hover:bg-white hover:text-blue-700 transition-colors">
              View Case Studies
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Solutions;