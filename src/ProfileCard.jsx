import React, { useState } from "react";
import { MapPin, Code, Mail, Share2 } from "lucide-react";
import heroImage from "./assets/suu.jpeg";

export default function ProfileCard() {
  const [isFollowing, setIsFollowing] = useState(false);

  const user = {
    name: "Sundus Arab",
    role: "Frontend Developer & UI/UX Enthusiast",
    location: "Mogadishu, Somalia",
    bio: "Passionate about UI/UX design. Tech stack: React, JavaScript, TailwindCSS, HTML/CSS. Always learning & Building 🚀",
    avatar: heroImage,
    skills: ["React", "JavaScript", "TailwindCSS", "HTML/CSS", "Vite", "Git"],
    socials: [
      { icon: Code, link: "https://github.com/suu-dev7", label: "GitHub" },
      { icon: Share2, link: "https://www.instagram.com/sundussssie?igsh=YWpmcDZoeDV5OW9y&utm_source=qr", label: "Instagram" },
      { icon: Mail, link: "mailto:safiyocarab524@gmail.com", label: "Email" },
    ],
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-stone-50 to-stone-100 flex items-center justify-center p-4 sm:p-6">
      {/* Main Card Container */}
      <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl border border-stone-200 overflow-hidden hover:shadow-3xl transition-all duration-300">
        
        {/* Banner Top - Gradient Header */}
        <div className="h-32 sm:h-40 bg-linear-to-r from-neutral-800 via-neutral-700 to-neutral-900" />

        {/* Profile Content */}
        <div className="px-6 sm:px-8 pb-8 relative">
          
          {/* Avatar - Overlapped */}
          <div className="-mt-16 mb-6 flex justify-center">
            <div className="relative">
              <img
                src={user.avatar}
                alt={user.name}
                className="w-32 h-32 rounded-full border-4 border-white object-cover shadow-lg ring-1 ring-stone-200"
              />
            </div>
          </div>

          {/* User Info Section */}
          <div className="text-center mb-6">
            <h2 className="text-2xl sm:text-3xl font-bold text-neutral-900 mb-1">
              {user.name}
            </h2>
            <p className="text-sm sm:text-base font-semibold text-neutral-600 mb-3">
              {user.role}
            </p>
            
            {/* Location Badge */}
            <div className="flex items-center justify-center gap-2 text-xs sm:text-sm text-neutral-500 mb-4 bg-stone-50 w-fit mx-auto px-3 py-1.5 rounded-full border border-stone-200">
              <MapPin className="w-4 h-4" />
              <span>{user.location}</span>
            </div>

            {/* Bio */}
            <p className="text-sm text-neutral-600 leading-relaxed line-clamp-3">
              {user.bio}
            </p>
          </div>

          {/* Skills Section */}
          <div className="mb-6">
            <h3 className="text-xs font-bold text-neutral-500 uppercase tracking-widest text-center mb-3">
              Skills
            </h3>
            <div className="flex flex-wrap justify-center gap-2">
              {user.skills.map((skill, index) => (
                <span
                  key={index}
                  className="px-3 py-1.5 text-xs font-semibold bg-stone-100 text-neutral-700 rounded-lg border border-stone-300 hover:bg-neutral-800 hover:text-white transition-all duration-200"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Social Links Section */}
          <div className="flex justify-center gap-3 mb-6">
            {user.socials.map((social, index) => {
              const Icon = social.icon;
              return (
                <a
                  key={index}
                  href={social.link}
                  aria-label={social.label}
                  className="p-2.5 bg-stone-100 text-neutral-700 rounded-lg border border-stone-200 hover:bg-neutral-800 hover:text-white hover:border-neutral-800 transition-all duration-200"
                >
                  <Icon className="w-5 h-5" />
                </a>
              );
            })}
          </div>

          {/* Follow Button */}
          <button
            onClick={() => setIsFollowing(!isFollowing)}
            className={`w-full py-2.5 px-4 rounded-lg font-semibold text-sm transition-all duration-200 border-2 ${
              isFollowing
                ? "bg-stone-100 text-neutral-800 border-stone-300 hover:bg-stone-200"
                : "bg-neutral-800 text-white border-neutral-800 hover:bg-black"
            }`}
          >
            {isFollowing ? "✓ Following" : "+ Follow"}
          </button>
        </div>
      </div>
    </div>
  );
}