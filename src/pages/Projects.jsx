// src/pages/Projects.jsx
import React from "react";
import project1 from "../assets/project1.png";
import project2 from "../assets/project2.png";
import project3 from "../assets/project3.png";
import project4 from "../assets/project4.png";

const projects = [
  {
    name: "Downtown AVM",
    description: "Bursa'nın en görkemli yaşam ve eğlence merkezi.",
    image: project1,
    link: "https://www.downtownbursa.com"
  },
  {
    name: "Arya 7",
    description: "Akıllı ev projelerimizin bir örneği.",
    image: project2,
    link: "https://www.gemart.com.tr/arya-7.html"
  },
  {
    name: "Arya 5",
    description: "Akıllı ev projelerimizin bir örneği.",
    image: project3,
    link: "https://www.gemart.com.tr/arya-5.html"
  },
  {
    name: "Arya 6",
    description: "Akıllı ev projelerimizin bir örneği.",
    image: project4,
    link: "https://www.gemart.com.tr/arya-6.html"
  },
];

const Projects = () => {
  return (
    <section className="bg-gray-50 py-12 px-6" id="projects">
      <h2 className="text-3xl font-bold text-center text-gray-800 mb-10">
        Projelerimiz
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {projects.map((project) => (
          <a
            key={project.name}
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative overflow-hidden rounded-lg shadow-lg transform hover:scale-105 transition duration-300"
          >
            {/* Proje Görseli */}
            <img
              src={project.image}
              alt={project.name}
              className="w-full h-48 object-cover"
            />

            {/* Hover Overlay */}
            <div className="absolute inset-0 flex flex-col justify-center items-center bg-black bg-opacity-50 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition duration-500">
              
              <h3 className="text-white font-bold text-lg mb-2 translate-y-8 group-hover:translate-y-0 transition-transform duration-500">
                {project.name}
              </h3>
              
              <p className="text-white text-sm text-center px-4 translate-y-12 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all delay-150 duration-700">
                {project.description}
              </p>

            </div>
          </a>
        ))}
      </div>
    </section>
  );
};

export default Projects;
