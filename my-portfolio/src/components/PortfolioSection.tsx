import React from 'react';

const PortfolioSection = () => {
    const projects = [
        {
            title: 'Project One',
            description: 'Description of project one.',
            link: 'https://github.com/user/project-one'
        },
        {
            title: 'Project Two',
            description: 'Description of project two.',
            link: 'https://github.com/user/project-two'
        },
        {
            title: 'Project Three',
            description: 'Description of project three.',
            link: 'https://github.com/user/project-three'
        }
    ];

    return (
        <section className="py-10 bg-gray-100">
            <div className="container mx-auto">
                <h2 className="text-3xl font-bold text-center mb-6">My Projects</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {projects.map((project, index) => (
                        <div key={index} className="bg-white p-5 rounded-lg shadow-md">
                            <h3 className="text-xl font-semibold">{project.title}</h3>
                            <p className="text-gray-700">{project.description}</p>
                            <a href={project.link} className="text-blue-500 hover:underline mt-2 block">
                                View Project
                            </a>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default PortfolioSection;