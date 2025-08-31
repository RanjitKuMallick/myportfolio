import React from 'react';

const PortfolioSection: React.FC = () => {
  const projects = [
    {
      title: 'Project One',
      description: 'This is a brief description of Project One.',
      link: 'https://example.com/project-one',
    },
    {
      title: 'Project Two',
      description: 'This is a brief description of Project Two.',
      link: 'https://example.com/project-two',
    },
    {
      title: 'Project Three',
      description: 'This is a brief description of Project Three.',
      link: 'https://example.com/project-three',
    },
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-center mb-8">My Projects</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div key={index} className="bg-white shadow-lg rounded-lg overflow-hidden">
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
                <p className="text-gray-700 mb-4">{project.description}</p>
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:underline"
                >
                  View Project
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PortfolioSection;