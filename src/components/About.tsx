import React from 'react';
import { Users, Target, Lightbulb, Award } from 'lucide-react';

const About: React.FC = () => {
  const founders = [
    {
      name: 'Leesandro Juanite',
      role: 'CEO & Co-Founder',
      expertise: 'Strategic Leadership & Business Development & AI/ML Engineer',
      achievements: 'Former VP at Tech Corp, 15+ years experience',
      image: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop', //Add photos kay wakoy mapangita na tarong na photo nila HAHAHA
    },
    {
      name: 'Genesis I. Polotan',
      role: 'CTO & Co-Founder',
      expertise: 'Network Engineer & Cybersecurity Specialist',
      achievements: 'Ex-Google Engineer, PhD in Computer Engineering',
      image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop', // Ate Gen multi verse :) 
    },
    {
      name: 'Alec Xavier Que Esteves',
      role: 'CPO & Co-Founder',
      expertise: 'Product Strategy & UX Design',
      achievements: 'Former Apple Design Lead, Award-winning designer',
      image: 'https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop',
    },
  ];

  const values = [
    {
      icon: Target,
      title: 'Vision-Driven',
      description: 'We aim to transform industries through innovative technology solutions that create lasting impact.',
    },
    {
      icon: Lightbulb,
      title: 'Innovation First',
      description: 'Constantly pushing boundaries and exploring new possibilities in technology and business.',
    },
    {
      icon: Award,
      title: 'Excellence',
      description: 'Committed to delivering exceptional quality in everything we do, from code to customer experience.',
    },
  ];

  return (
    <section id="about" className="py-20 bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-6">
        {/* Section header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
            About SPHR
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Founded by visionary leaders with decades of combined experience, SPHR represents 
            the convergence of innovation, expertise, and ambition.
          </p>
        </div>

        {/* Company story */}
        <div className="bg-white dark:bg-gray-800 rounded-3xl p-8 md:p-12 mb-16 shadow-xl">
          <div className="flex items-center mb-8">
            <Users className="w-8 h-8 text-blue-700 dark:text-blue-400 mr-4" />
            <h3 className="text-3xl font-bold text-gray-900 dark:text-white">Our Journey</h3>
          </div>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed mb-6">
                SPHR was born from a shared vision among three industry veterans who recognized 
                the transformative potential of emerging technologies. Our journey began in early 2024, 
                when we decided to combine our unique expertise to create solutions that matter.
              </p>
              <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
                Today, we're building cutting-edge products that bridge the gap between complex 
                technology and real-world applications, making innovation accessible to businesses of all sizes.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center p-6 bg-blue-50 dark:bg-blue-900/20 rounded-2xl">
                <div className="text-3xl font-bold text-blue-700 dark:text-blue-400 mb-2">2024</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Founded</div>
              </div>
              <div className="text-center p-6 bg-emerald-50 dark:bg-emerald-900/20 rounded-2xl">
                <div className="text-3xl font-bold text-emerald-600 dark:text-emerald-400 mb-2">3</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Co-Founders</div>
              </div>
              <div className="text-center p-6 bg-amber-50 dark:bg-amber-900/20 rounded-2xl">
                <div className="text-3xl font-bold text-amber-600 dark:text-amber-400 mb-2">50+</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Years Combined Exp.</div>
              </div>
              <div className="text-center p-6 bg-purple-50 dark:bg-purple-900/20 rounded-2xl">
                <div className="text-3xl font-bold text-purple-600 dark:text-purple-400 mb-2">∞</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Possibilities</div>
              </div>
            </div>
          </div>
        </div>

        {/* Founding members */}
        <div className="mb-16">
          <h3 className="text-3xl font-bold text-gray-900 dark:text-white text-center mb-12">
            Meet Our Founders
          </h3>
          <div className="grid md:grid-cols-3 gap-8">
            {founders.map((founder, index) => (
              <div
                key={index}
                className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
              >
                <div className="relative mb-6">
                  <img
                    src={founder.image}
                    alt={founder.name}
                    className="w-32 h-32 rounded-full mx-auto object-cover shadow-lg"
                  />
                </div>
                <div className="text-center">
                  <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                    {founder.name}
                  </h4>
                  <p className="text-blue-700 dark:text-blue-400 font-semibold mb-3">
                    {founder.role}
                  </p>
                  <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">
                    {founder.expertise}
                  </p>
                  <p className="text-gray-500 dark:text-gray-500 text-sm">
                    {founder.achievements}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Company values */}
        <div className="grid md:grid-cols-3 gap-8">
          {values.map((value, index) => (
            <div
              key={index}
              className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 group"
            >
              <div className="flex items-center justify-center w-16 h-16 bg-blue-100 dark:bg-blue-900/30 rounded-2xl mb-6 group-hover:scale-110 transition-transform">
                <value.icon className="w-8 h-8 text-blue-700 dark:text-blue-400" />
              </div>
              <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                {value.title}
              </h4>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                {value.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;