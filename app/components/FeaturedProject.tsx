"use client";

import { motion } from "framer-motion";
import { featuredProjectTitle, projects } from "../data";

export default function FeaturedProject() {
  const project = projects.find((item) => item.title === featuredProjectTitle);
  if (!project) return null;

  return (
    <section className="py-20 px-4 bg-white dark:bg-gray-900">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="text-warm-brown dark:text-terracotta font-medium text-sm uppercase tracking-wider">
            Featured Project
          </span>
          <h2 className="text-4xl font-bold text-dark-brown dark:text-cream mb-4">
            {project.title}
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-warm-brown to-sunset mx-auto rounded-full" />
        </motion.div>
        <div className="bg-cream dark:bg-deep-slate rounded-2xl p-8 shadow-xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-2xl font-bold text-dark-brown dark:text-cream mb-4">The Problem</h3>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">{project.problem}</p>
              <h3 className="text-2xl font-bold text-dark-brown dark:text-cream mt-6 mb-4">The Solution</h3>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">{project.solution}</p>
              <h3 className="text-2xl font-bold text-dark-brown dark:text-cream mt-6 mb-4">Key Features</h3>
              <ul className="space-y-2 list-disc pl-5 text-gray-600 dark:text-gray-400">
                {project.metrics.map((metric) => <li key={metric}>{metric}</li>)}
              </ul>
            </div>
            <div className="bg-white dark:bg-gray-800 rounded-xl p-6 flex flex-col justify-center">
              <h4 className="text-sm font-medium text-gray-500 mb-2">Tech Stack</h4>
              <div className="flex flex-wrap gap-2 mb-4">
                {project.technologies.map((tech) => (
                  <span key={tech} className="px-3 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 text-xs rounded-full">{tech}</span>
                ))}
              </div>
              <ul className="space-y-2 list-disc pl-5 mb-5 text-gray-600 dark:text-gray-400">
                {project.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
              </ul>
              <a href={project.github} target="_blank" rel="noopener noreferrer" className="text-warm-brown dark:text-terracotta hover:underline">
                Private repository
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
