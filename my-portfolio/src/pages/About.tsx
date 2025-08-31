import React from "react";
import { motion } from "framer-motion";
import { Briefcase, GraduationCap, Code, BookOpen, Palette, Dumbbell, Camera, Globe } from "lucide-react";

const About: React.FC = () => {
  const education = [
    {
      degree: "B.Sc. in Information Science & Telecommunication",
      school: "Ravenshaw University",
      period: "2022 - 2026",
      description:
        "Specializing in software engineering, web development, and data structures.",
    },
  ];

  const experience = [
    {
      title: "Web Developer Intern",
      company: "Prodigy Technologies",
      period: "Feb – Mar 2025",
      description:
        "Built responsive web apps with React & TypeScript. Collaborated with designers to deliver modern, user-friendly interfaces.",
    },
    {
      title: "Freelance Web Developer",
      company: "Self-Employed",
      period: "2024 – Present",
      description:
        "Delivered custom websites for local businesses using modern web technologies, focusing on scalability and performance.",
    },
  ];

  const interests = [
    { icon: <Code size={32} />, title: "Coding", description: "Building innovative web applications" },
    { icon: <BookOpen size={32} />, title: "Learning", description: "Exploring new technologies & frameworks" },
    { icon: <Palette size={32} />, title: "Design", description: "Crafting beautiful and intuitive UIs" },
    { icon: <Dumbbell size={32} />, title: "Fitness", description: "Staying active and balanced" },
    { icon: <Camera size={32} />, title: "Photography", description: "Capturing creative perspectives" },
    { icon: <Globe size={32} />, title: "Travel", description: "Exploring new places and cultures" },
  ];

  return (
    <div className="pt-16 min-h-screen">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-indigo-100">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <motion.h1
            className="text-5xl md:text-6xl font-extrabold text-gray-800 mb-6"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            About Me
          </motion.h1>
          <motion.p
            className="text-xl text-gray-600 max-w-3xl mx-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            Get to know more about my journey, skills, and what drives me as a
            developer.
          </motion.p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
            {/* Profile Graphic */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7 }}
              className="flex justify-center"
            >
              <div className="w-80 h-80 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center shadow-2xl">
                <div className="w-72 h-72 bg-white rounded-full flex items-center justify-center">
                  <Code size={80} className="text-blue-600" />
                </div>
              </div>
            </motion.div>

            {/* Bio */}
            <motion.div
              className="space-y-6"
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
            >
              <h2 className="text-4xl font-bold text-gray-800">
                Hello! I'm Ranjit Kumar Mallick
              </h2>
              <p className="text-lg text-gray-700 leading-relaxed">
                I’m a full-stack developer with expertise in Node.js, Express,
                MySQL, and Firebase Auth. I enjoy building scalable backend
                systems and seamless frontends that bring ideas to life. My
                focus is on writing clean, efficient code and creating products
                that provide real value to users.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed">
                My journey started at 16, and since then, I’ve been passionate
                about exploring new technologies and solving real-world
                problems. I specialize in web development but love expanding my
                skill set through continuous learning.
              </p>
              <div className="flex flex-wrap gap-4 mt-8">
                <span className="bg-blue-100 text-blue-800 px-4 py-2 rounded-full font-medium shadow-sm">
                  Problem Solver
                </span>
                <span className="bg-purple-100 text-purple-800 px-4 py-2 rounded-full font-medium shadow-sm">
                  Team Player
                </span>
                <span className="bg-green-100 text-green-800 px-4 py-2 rounded-full font-medium shadow-sm">
                  Quick Learner
                </span>
                <span className="bg-orange-100 text-orange-800 px-4 py-2 rounded-full font-medium shadow-sm">
                  Creative Thinker
                </span>
              </div>
            </motion.div>
          </div>

          {/* Education */}
          <div className="mb-20">
            <h3 className="text-3xl font-bold text-gray-800 mb-8 text-center flex items-center justify-center gap-2">
              <GraduationCap className="text-blue-600" /> Education
            </h3>
            <div className="max-w-4xl mx-auto">
              {education.map((edu, index) => (
                <motion.div
                  key={index}
                  className="bg-white rounded-xl shadow-lg p-8 border border-gray-100 hover:shadow-2xl transition-all duration-300"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                >
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                    <h4 className="text-xl font-bold text-gray-800">
                      {edu.degree}
                    </h4>
                    <span className="text-blue-600 font-semibold">
                      {edu.period}
                    </span>
                  </div>
                  <p className="text-lg text-gray-700 mb-2">{edu.school}</p>
                  <p className="text-gray-600">{edu.description}</p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Experience */}
          <div className="mb-20">
            <h3 className="text-3xl font-bold text-gray-800 mb-8 text-center flex items-center justify-center gap-2">
              <Briefcase className="text-blue-600" /> Experience
            </h3>
            <div className="max-w-4xl mx-auto space-y-6">
              {experience.map((exp, index) => (
                <motion.div
                  key={index}
                  className="bg-white rounded-xl shadow-lg p-8 border border-gray-100 hover:shadow-2xl transition-all duration-300"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.2 }}
                >
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                    <div>
                      <h4 className="text-xl font-bold text-gray-800">
                        {exp.title}
                      </h4>
                      <p className="text-lg text-gray-700">{exp.company}</p>
                    </div>
                    <span className="text-blue-600 font-semibold">
                      {exp.period}
                    </span>
                  </div>
                  <p className="text-gray-600">{exp.description}</p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Interests */}
          <div>
            <h3 className="text-3xl font-bold text-gray-800 mb-8 text-center">
              Interests & Hobbies
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
              {interests.map((interest, index) => (
                <motion.div
                  key={index}
                  className="bg-white rounded-xl shadow-lg p-6 text-center hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <div className="text-blue-600 flex justify-center mb-4">
                    {interest.icon}
                  </div>
                  <h4 className="text-xl font-bold text-gray-800 mb-2">
                    {interest.title}
                  </h4>
                  <p className="text-gray-600">{interest.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
