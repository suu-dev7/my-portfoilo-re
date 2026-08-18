import React, { useState } from "react";
import { MapPin, Code, Mail, Share2, ExternalLink, GitBranch, ArrowDown } from "lucide-react";
import heroImage from "./assets/suu.jpeg";

export default function Portfolio() {
  const [isFollowing, setIsFollowing] = useState(false);

  const projects = [
    {
      title: "my-portfoilo",
      description: "Personal portfolio website showcasing my work and projects",
      tech: ["HTML", "CSS", "JavaScript"],
      link: "https://github.com/suu-dev7/my-portfoilo",
      color: "from-blue-500 to-blue-600",
    },
    {
      title: "to-Do-list-App",
      description: "Interactive task management application with modern UI",
      tech: ["JavaScript", "CSS", "DOM"],
      link: "https://github.com/suu-dev7/to-Do-list-App",
      color: "from-purple-500 to-purple-600",
    },
    {
      title: "Profile Card",
      description: "Beautiful React component for displaying professional profiles",
      tech: ["React", "Tailwind CSS", "Lucide Icons"],
      link: "https://github.com/suu-dev7",
      color: "from-emerald-500 to-emerald-600",
    },
  ];

  const skills = [
    { category: "Frontend", items: ["React", "JavaScript", "HTML/CSS", "TailwindCSS", "Vite"] },
    { category: "Tools & Others", items: ["Git", "GitHub", "VS Code", "Responsive Design", "UI/UX"] },
  ];

  return (
    <div className="min-h-screen bg-linear-to-b from-neutral-950 via-neutral-900 to-neutral-950 text-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-neutral-950/80 backdrop-blur-md border-b border-neutral-800 z-50">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold bg-linear-to-r from-emerald-400 to-blue-400 bg-clip-text text-transparent">
            Sundus Arab
          </h1>
          <div className="flex gap-6">
            <a href="#projects" className="text-neutral-300 hover:text-white transition">Projects</a>
            <a href="#skills" className="text-neutral-300 hover:text-white transition">Skills</a>
            <a href="#contact" className="text-neutral-300 hover:text-white transition">Contact</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center pt-20 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Profile Image */}
            <div className="flex justify-center order-first md:order-last">
              <div className="relative">
                <div className="absolute inset-0 bg-linear-to-r from-emerald-500 to-blue-500 rounded-3xl blur-3xl opacity-30" />
                <img
                  src={heroImage}
                  alt="Sundus Arab"
                  className="w-96 h-96 rounded-3xl object-cover object-center border-4 border-emerald-500/50 relative z-10 shadow-2xl hover:shadow-emerald-500/30 transition-shadow"
                />
              </div>
            </div>

            {/* Profile Info */}
            <div>
              <h2 className="text-5xl font-bold mb-4 bg-linear-to-r from-emerald-400 to-blue-400 bg-clip-text text-transparent">
                Sundus Arab
              </h2>
              <p className="text-2xl text-emerald-400 mb-4">Frontend Developer & UI/UX Enthusiast</p>
              
              <p className="text-neutral-300 text-lg mb-6 leading-relaxed">
                Passionate about UI/UX design and building beautiful, responsive web applications. 
                Tech stack: React, JavaScript, TailwindCSS, HTML/CSS. Always learning & Building 🚀
              </p>

              <div className="flex items-center gap-2 text-neutral-400 mb-8">
                <MapPin className="w-5 h-5 text-emerald-400" />
                <span>Mogadishu, Somalia</span>
              </div>

              {/* CTA Buttons */}
              <div className="flex gap-4 mb-8">
                <a href="https://github.com/suu-dev7" target="_blank" rel="noopener noreferrer" className="px-6 py-3 bg-linear-to-r from-emerald-500 to-emerald-600 rounded-lg font-semibold hover:shadow-lg hover:shadow-emerald-500/50 transition-all flex items-center gap-2">
                  <GitBranch className="w-5 h-5" />
                  View GitHub
                </a>
                <a
                  href="mailto:safiyocarab524@gmail.com"
                  className="px-6 py-3 border-2 border-emerald-500 text-emerald-400 rounded-lg font-semibold hover:bg-emerald-500/10 transition-all flex items-center gap-2"
                >
                  <Mail className="w-5 h-5" />
                  Get in Touch
                </a>
              </div>

              {/* Social Links */}
              <div className="flex gap-3">
                <a href="https://github.com/suu-dev7" target="_blank" rel="noopener noreferrer" className="p-3 bg-neutral-800 rounded-lg hover:bg-emerald-500/20 transition">
                  <Code className="w-5 h-5" />
                </a>
                <a href="https://www.instagram.com/sundussssie" target="_blank" rel="noopener noreferrer" className="p-3 bg-neutral-800 rounded-lg hover:bg-emerald-500/20 transition">
                  <Share2 className="w-5 h-5" />
                </a>
                <a href="mailto:safiyocarab524@gmail.com" className="p-3 bg-neutral-800 rounded-lg hover:bg-emerald-500/20 transition">
                  <Mail className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>

          {/* Scroll indicator */}
          <div className="flex justify-center mt-12 animate-bounce">
            <ArrowDown className="w-6 h-6 text-emerald-400" />
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 px-6 bg-neutral-900/50">
        <div className="max-w-6xl mx-auto">
          <h3 className="text-4xl font-bold mb-16 text-center">Featured Projects</h3>
          
          <div className="grid md:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <a
                key={index}
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-neutral-800/50 border border-neutral-700 rounded-xl p-6 hover:border-emerald-500 transition-all hover:shadow-2xl hover:shadow-emerald-500/20"
              >
                {/* Header gradient */}
                <div className={`h-32 bg-linear-to-r ${project.color} rounded-lg mb-6 opacity-20 group-hover:opacity-30 transition`} />

                {/* Title */}
                <h4 className="text-xl font-bold mb-3 group-hover:text-emerald-400 transition flex items-center gap-2">
                  {project.title}
                  <ExternalLink className="w-4 h-4 opacity-0 group-hover:opacity-100 transition" />
                </h4>

                {/* Description */}
                <p className="text-neutral-300 mb-6 text-sm leading-relaxed">
                  {project.description}
                </p>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech, i) => (
                    <span key={i} className="px-3 py-1 bg-emerald-500/10 text-emerald-300 text-xs rounded-full border border-emerald-500/20">
                      {tech}
                    </span>
                  ))}
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <h3 className="text-4xl font-bold mb-16 text-center">Skills & Expertise</h3>
          
          <div className="grid md:grid-cols-2 gap-12">
            {skills.map((skill, index) => (
              <div key={index} className="bg-neutral-800/30 border border-neutral-700 rounded-xl p-8">
                <h4 className="text-2xl font-bold mb-6 text-emerald-400">{skill.category}</h4>
                <div className="grid grid-cols-2 gap-4">
                  {skill.items.map((item, i) => (
                    <div key={i} className="flex items-center gap-2 text-neutral-300">
                      <div className="w-2 h-2 bg-emerald-400 rounded-full" />
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-6 border-t border-neutral-800">
        <div className="max-w-4xl mx-auto text-center">
          <h3 className="text-4xl font-bold mb-8">Let's Connect</h3>
          <p className="text-neutral-300 text-lg mb-12 max-w-2xl mx-auto">
            I'm always interested in hearing about new projects and opportunities. Feel free to reach out!
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="mailto:safiyocarab524@gmail.com"
              className="px-8 py-4 bg-linear-to-r from-emerald-500 to-emerald-600 rounded-lg font-semibold hover:shadow-lg hover:shadow-emerald-500/50 transition-all"
            >
              Send Email
            </a>
            <a
              href="https://github.com/suu-dev7"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 border-2 border-emerald-500 text-emerald-400 rounded-lg font-semibold hover:bg-emerald-500/10 transition-all"
            >
              Visit GitHub
            </a>
          </div>

          {/* Footer */}
          <div className="mt-20 pt-8 border-t border-neutral-800">
            <p className="text-neutral-500 text-sm">
              © 2026 Sundus Arab. Built with React, Tailwind CSS & ❤️
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
