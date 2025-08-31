import React from 'react';

const About: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-4xl font-bold text-center mb-6">About Me</h1>
      <p className="text-lg text-gray-700 mb-4">
        Hello! I'm a passionate web developer and a student, dedicated to creating beautiful and functional web applications. I enjoy learning new technologies and improving my skills in front-end and back-end development.
      </p>
      <p className="text-lg text-gray-700 mb-4">
        My journey in web development began with a curiosity for how websites work. Since then, I have honed my skills in various technologies, including React, Tailwind CSS, and Node.js. I love building projects that solve real-world problems and enhance user experiences.
      </p>
      <p className="text-lg text-gray-700 mb-4">
        When I'm not coding, you can find me exploring new tech trends, reading books, or working on personal projects. I'm always eager to collaborate and learn from others in the tech community.
      </p>
      <h2 className="text-2xl font-semibold mt-8 mb-4">Skills</h2>
      <ul className="list-disc list-inside text-gray-700">
        <li>HTML, CSS, JavaScript</li>
        <li>React.js</li>
        <li>Node.js and Express</li>
        <li>Tailwind CSS</li>
        <li>RESTful APIs</li>
      </ul>
    </div>
  );
};

export default About;