// @flow strict

import * as React from 'react';

function ProjectCard({ project }) {
  return (
    <div className="bg-[#0d1224] border border-[#1b2c68a0] rounded-xl overflow-hidden shadow-lg hover:shadow-cyan-500/20 transition-all duration-300">

      {/* Header */}
      <div className="relative px-6 py-5 border-b border-indigo-900">
        <div className="flex space-x-2 absolute left-6 top-1/2 -translate-y-1/2">
          <div className="w-3 h-3 rounded-full bg-red-400"></div>
          <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
          <div className="w-3 h-3 rounded-full bg-green-400"></div>
        </div>

        <h2 className="text-center text-2xl font-bold text-[#16f2b3]">
          {project.name}
        </h2>
      </div>

      {/* Body */}
      <div className="p-6 text-gray-300">

        {/* Role */}
        <div className="mb-6">
          <h3 className="text-lg font-semibold text-white mb-2">
            Role
          </h3>
          <p>{project.role}</p>
        </div>

        {/* Technologies */}
        <div className="mb-6">
          <h3 className="text-lg font-semibold text-white mb-2">
            Technologies Used
          </h3>

          <div className="flex flex-wrap gap-2">
            {project.tools.map((tool, index) => (
              <span
                key={index}
                className="bg-indigo-800 text-white text-sm px-3 py-1 rounded-full"
              >
                {tool}
              </span>
            ))}
          </div>
        </div>

        {/* Description */}
        <div className="mb-8">
          <h3 className="text-lg font-semibold text-white mb-2">
            Description
          </h3>

          <p className="leading-8 text-gray-400">
            {project.description}
          </p>
        </div>

        {/* Buttons */}
        <div className="flex gap-4">

          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2 rounded-lg bg-cyan-500 hover:bg-cyan-600 text-black font-semibold transition duration-300"
            >
              Visit Project
            </a>
          )}

          {project.code && (
            <a
              href={project.code}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2 rounded-lg border border-cyan-500 text-cyan-400 hover:bg-cyan-500 hover:text-black transition duration-300"
            >
              Source Code
            </a>
          )}

        </div>

      </div>

    </div>
  );
}

export default ProjectCard;