import React, { useState } from "react";
import { FaExternalLinkAlt, FaGithub as FaGithubProject } from "react-icons/fa";

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState("all");

  const projects = [
    {
      id: 1,
      title: "E-Commerce Website",
      description:
        "A fully responsive e-commerce platform with shopping cart, user authentication, and payment integration.",
      image: "/project1.jpg",
      technologies: ["React", "Node.js", "MongoDB", "Tailwind CSS"],
      category: "web",
      liveLink: "#",
      githubLink: "#",
    },
    {
      id: 2,
      title: "Task Management App",
      description:
        "A productivity app for managing daily tasks with drag & drop functionality and real-time updates.",
      image: "/project2.jpg",
      technologies: ["React", "Firebase", "Material-UI", "Redux"],
      category: "web",
      liveLink: "#",
      githubLink: "#",
    },
    {
      id: 3,
      title: "Weather Dashboard",
      description:
        "Real-time weather application with location detection and 5-day forecast.",
      image: "/project3.jpg",
      technologies: ["JavaScript", "API", "CSS3", "HTML5"],
      category: "web",
      liveLink: "#",
      githubLink: "#",
    },
    {
      id: 4,
      title: "Portfolio Website",
      description:
        "Modern portfolio website with smooth animations and responsive design.",
      image: "/project4.jpg",
      technologies: ["React", "Tailwind CSS", "Framer Motion", "Vite"],
      category: "design",
      liveLink: "#",
      githubLink: "#",
    },
    {
      id: 5,
      title: "Mobile Fitness App",
      description:
        "Cross-platform fitness tracking application with workout plans and progress monitoring.",
      image: "/project5.jpg",
      technologies: ["React Native", "Firebase", "Chart.js", "TypeScript"],
      category: "mobile",
      liveLink: "#",
      githubLink: "#",
    },
    {
      id: 6,
      title: "Restaurant Booking System",
      description:
        "Online reservation system for restaurants with table management and notifications.",
      image: "/project6.jpg",
      technologies: ["Vue.js", "Express", "MySQL", "Socket.io"],
      category: "web",
      liveLink: "#",
      githubLink: "#",
    },
  ];

  const categories = [
    { id: "all", name: "All Projects" },
    { id: "web", name: "Web Development" },
    { id: "mobile", name: "Mobile Apps" },
    { id: "design", name: "UI/UX Design" },
  ];

  const filteredProjects =
    activeFilter === "all"
      ? projects
      : projects.filter((project) => project.category === activeFilter);

  return (
    <div
      id="project"
      className="min-h-screen  text-brown-800 flex flex-col justify-between"
    >
      {/* Main Content */}
      <div className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-16 py-8">
        <div className="text-center mb-12">
          <h1 className="font-bold text-4xl sm:text-5xl lg:text-6xl mb-4 text-brown-900">
            My Projects
          </h1>

          <p className="text-brown-700 max-w-2xl mx-auto text-lg leading-relaxed">
            Here are some of my recent projects that showcase my skills and
            experience in web development and design.
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveFilter(category.id)}
              className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                activeFilter === category.id
                  ? "bg-brown-700 text-white shadow-lg"
                  : "bg-brown-200 text-brown-700 hover:bg-brown-300 hover:text-brown-900"
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="bg-brown-200/50 backdrop-blur-sm rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
            >
              {/* Project Image */}
              <div className="h-48 bg-brown-300 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-brown-400 to-brown-600 opacity-80"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-white text-lg font-semibold">
                    Project Image
                  </span>
                </div>
              </div>

              {/* Project Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-brown-900 mb-3">
                  {project.title}
                </h3>

                <p className="text-brown-700 mb-4 text-sm leading-relaxed">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-brown-300 text-brown-800 rounded-full text-xs font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Project Links */}
                <div className="flex gap-3">
                  <a
                    href={project.liveLink}
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-brown-700 text-white rounded-full hover:bg-brown-800 transition-all duration-300 text-sm font-medium"
                  >
                    <FaExternalLinkAlt className="text-xs" />
                    Live Demo
                  </a>
                  <a
                    href={project.githubLink}
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-brown-200 text-brown-700 rounded-full hover:bg-brown-300 transition-all duration-300 text-sm font-medium"
                  >
                    <FaGithubProject className="text-xs" />
                    Code
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Projects;
