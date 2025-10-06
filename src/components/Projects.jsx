import React, { useRef } from "react";
import { assets, projectsData } from "../assets/assets";

const Projects = () => {
  const scrollRef = useRef(null);
  const scrollAmount = 320;

  const nextProject = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };

  const prevProject = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: -scrollAmount, behavior: "smooth" });
    }
  };

  return (
    <div
      id="Projects"
      className="container mx-auto text-center py-20 px-6 sm:px-10 lg:px-24 flex flex-col gap-6 items-center overflow-hidden"
    >
      {/* Heading */}
      <h1 className="text-2xl sm:text-4xl font-bold mb-2">
        Projects{" "}
        <span className="underline underline-offset-4 decoration-1 font-light">
          Completed
        </span>
      </h1>

      {/* Tagline */}
      <p className="text-center text-gray-500 mb-6 max-w-md mx-auto leading-relaxed">
        <span className="block">Explore Our Portfolio.</span>
        <span className="block">Crafting Spaces, Building Legacies</span>
      </p>

      {/* Buttons aligned to right */}
      <div className="flex justify-end items-center w-full mb-4">
        <button
          className="p-3 bg-gray-200 rounded-full mr-2 hover:bg-gray-300 transition"
          aria-label="Previous Project"
          onClick={prevProject}
        >
          <img src={assets.left_arrow} alt="Previous" className="w-5 h-5" />
        </button>
        <button
          className="p-3 bg-gray-200 rounded-full hover:bg-gray-300 transition"
          aria-label="Next Project"
          onClick={nextProject}
        >
          <img src={assets.right_arrow} alt="Next" className="w-5 h-5" />
        </button>
      </div>

      {/* Project cards slider */}
      <div
        ref={scrollRef}
        className="flex overflow-x-auto space-x-6 scroll-smooth w-full
        [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
      >
        {projectsData.map((project, index) => (
          <div
            key={index}
            className="min-w-[260px] sm:min-w-[300px] md:min-w-[340px] lg:min-w-[380px]
            shadow-lg rounded-2xl overflow-hidden bg-white flex-shrink-0"
          >
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-56 sm:h-64 object-cover"
            />

            {/* Blue bottom section */}
            <div className="p-4 text-left bg-blue-500 text-white">
              <h2 className="text-xl font-semibold mb-1">{project.title}</h2>
              <p className="text-gray-200 mb-1">{project.location}</p>
              <p className="font-bold">{project.price}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Projects;
