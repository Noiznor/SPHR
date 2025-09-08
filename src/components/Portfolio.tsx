import React from 'react';
import { ExternalLink, Github, Award, TrendingUp, Users2, Rocket } from 'lucide-react';

const Portfolio: React.FC = () => {
  const projects = [
    {
      title: 'Enterprise Analytics Platform',
      description: 'A comprehensive business intelligence solution that processes millions of data points to provide real-time insights and predictive analytics for Fortune 500 companies.',
      image: 'https://images.pexels.com/photos/265087/pexels-photo-265087.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop',
      technologies: ['React', 'Node.js', 'Python', 'AWS', 'PostgreSQL'],
      impact: 'Increased decision-making speed by 75%',
      status: 'Production',
    },
    {
      title: 'AI-Powered University Service Bot',
      description: 'AI-driven service assistant designed specifically for universities and colleges. The bot acts as a 24/7 digital helper for students, faculty, and staff, making it easier to access information, request services, and navigate campus life.',
      image: 'https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop',
      technologies: ['Python', 'TensorFlow', 'OpenAI API', 'FastAPI', 'Redis'],
      impact: 'Reduced support costs by 60%',
      status: 'Beta Testing',
    },
    {
      title: 'Self Kiosk PhotoBox',
      description: 'An innovative, self-service photo booth designed to make capturing moments simple, fun, and seamless. The PhotoBox allows users to take professional-quality photos on their own through an intuitive touchscreen interface. It’s ideal for events, retail spaces, and businesses that want to offer customers an engaging and memorable experience.',
      image: 'https://images.pexels.com/photos/4481327/pexels-photo-4481327.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop',
      technologies: ['Solidity', 'Web3.js', 'React', 'Node.js', 'IPFS'],
      impact: 'Improved transparency by 100%',
      status: 'MVP Complete',
    },
  ];

  const achievements = [
    {
      icon: Award,
      title: 'Industry Recognition',
      value: '5 Awards',
      description: 'Recognition for innovative solutions and technical excellence',
    },
    {
      icon: TrendingUp,
      title: 'Client Success Rate',
      value: '98%',
      description: 'Project success rate with measurable business impact',
    },
    {
      icon: Users2,
      title: 'Team Expertise',
      value: '50+ Years',
      description: 'Combined experience across multiple technology domains',
    },
    {
      icon: Rocket,
      title: 'Innovation Index',
      value: 'Top 10%',
      description: 'Ranked among most innovative startups in our sector',
    },
  ];

  const memberContributions = [
    {
      name: 'Leesandro Juanite',
      role: 'CEO & Co-Founder',
      contributions: [
        'Led strategic partnerships resulting in 300% growth',
        'Secured $2M in seed funding from tier-1 investors',
        'Built core AI/ML capabilities powering flagship products',
      ],
    },
    {
      name: 'Genesis I. Polotan',
      role: 'CTO & Co-Founder',
      contributions: [
        'Architected scalable systems handling 10M+ requests/day',
        'Architected a scalable and smart networking infrastructure with almost 0 down time',
        'Led technical team to achieve 99.9% system uptime',
      ],
    },
    {
      name: 'Alec Xavier Que Esteves',
      role: 'CPO & Co-Founder',
      contributions: [
        'Designed award-winning user experiences with 95% satisfaction',
        'Reduced user onboarding time by 80% through UX optimization',
        'Established design system adopted across all products',
      ],
    },
  ];

  return (
    <section id="portfolio" className="py-20 bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-6">
        {/* Section header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
            Our Portfolio
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Showcasing our journey of innovation, the impact we've created, 
            and the contributions of our exceptional founding team.
          </p>
        </div>

        {/* Key achievements */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {achievements.map((achievement, index) => (
            <div
              key={index}
              className="bg-white dark:bg-gray-800 rounded-2xl p-6 text-center shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-1"
            >
              <div className="flex items-center justify-center w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-xl mb-4 mx-auto">
                <achievement.icon className="w-6 h-6 text-blue-700 dark:text-blue-400" />
              </div>
              <div className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
                {achievement.value}
              </div>
              <div className="text-sm font-semibold text-blue-700 dark:text-blue-400 mb-2">
                {achievement.title}
              </div>
              <div className="text-xs text-gray-600 dark:text-gray-400">
                {achievement.description}
              </div>
            </div>
          ))}
        </div>

        {/* Projects showcase */}
        <div className="mb-16">
          <h3 className="text-3xl font-bold text-gray-900 dark:text-white text-center mb-12">
            Featured Projects
          </h3>
          <div className="grid lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <div
                key={index}
                className="bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 group hover:-translate-y-2"
              >
                {/* Project image */}
                <div className="relative overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute top-4 right-4">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        project.status === 'Production'
                          ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400'
                          : project.status === 'Beta Testing'
                          ? 'bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400'
                          : 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400'
                      }`}
                    >
                      {project.status}
                    </span>
                  </div>
                </div>

                {/* Project content */}
                <div className="p-6">
                  <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                    {project.title}
                  </h4>
                  <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Impact */}
                  <div className="bg-emerald-50 dark:bg-emerald-900/20 rounded-lg p-3 mb-4">
                    <p className="text-emerald-700 dark:text-emerald-400 text-sm font-semibold">
                      Impact: {project.impact}
                    </p>
                  </div>

                  {/* Technologies */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies.map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded text-xs"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Action buttons */}
                  <div className="flex space-x-3">
                    <button className="flex-1 bg-blue-700 hover:bg-blue-800 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-colors flex items-center justify-center space-x-2">
                      <ExternalLink className="w-4 h-4" />
                      <span>View Project</span>
                    </button>
                    <button className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                      <Github className="w-4 h-4 text-gray-600 dark:text-gray-400" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Individual contributions */}
        <div>
          <h3 className="text-3xl font-bold text-gray-900 dark:text-white text-center mb-12">
            Founding Member Contributions
          </h3>
          <div className="grid lg:grid-cols-3 gap-8">
            {memberContributions.map((member, index) => (
              <div
                key={index}
                className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300"
              >
                <div className="text-center mb-6">
                  <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-1">
                    {member.name}
                  </h4>
                  <p className="text-blue-700 dark:text-blue-400 font-semibold text-sm">
                    {member.role}
                  </p>
                </div>
                <div className="space-y-4">
                  {member.contributions.map((contribution, contribIndex) => (
                    <div
                      key={contribIndex}
                      className="flex items-start space-x-3"
                    >
                      <div className="w-2 h-2 bg-emerald-500 rounded-full mt-2 flex-shrink-0"></div>
                      <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                        {contribution}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;