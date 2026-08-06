"use client";

import { useState } from "react";

export default function VideoPlayer({ videoUrl, title }) {
  const [isPlaying, setIsPlaying] = useState(false);

  // If no URL is provided, display a high-fidelity video thumbnail player placeholder
  const videoId = videoUrl ? videoUrl.split("embed/")[1] || "dQw4w9WgXcQ" : "dQw4w9WgXcQ";
  
  // Custom YouTube embed parameters:
  // modestbranding=1 (reduces YouTube branding)
  // rel=0 (shows related videos only from the same channel)
  // fs=0 (disables fullscreen to keep overlays active on top of iframe)
  // iv_load_policy=3 (hides annotations)
  // disablekb=1 (disables keyboard shortcuts to prevent navigating out)
  const embedUrl = `https://www.youtube.com/embed/${videoId}?autoplay=1&modestbranding=1&rel=0&showinfo=0&fs=0&iv_load_policy=3&disablekb=1`;

  return (
    <div className="relative w-full overflow-hidden rounded-xl border border-slate-200 bg-slate-950 shadow-md aspect-video">
      {isPlaying ? (
        <div className="relative w-full h-full">
          <iframe
            className="h-full w-full"
            src={embedUrl}
            title={title || "Course Video Lecture"}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          ></iframe>

          {/* Click-blocking overlay layer to white-label the YouTube player */}
          <div className="absolute inset-0 pointer-events-none select-none z-10">
            {/* Top Overlay: Covers video title link, channel icon, and Share button capsule dynamically */}
            <div 
              className="absolute top-0 left-0 right-0 h-[18%] bg-transparent pointer-events-auto cursor-default"
              onContextMenu={(e) => e.preventDefault()}
            />

            {/* Bottom-Right Overlay: Covers the YouTube logo link, settings, and fullscreen buttons dynamically */}
            <div 
              className="absolute bottom-0 right-0 w-[32%] h-[18%] bg-transparent pointer-events-auto cursor-default"
              onContextMenu={(e) => e.preventDefault()}
            />
          </div>
        </div>
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center text-white bg-slate-900/90 relative">
          
          {/* Decorative backdrop gradients */}
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-400 via-blue-800 to-transparent pointer-events-none"></div>

          <button
            onClick={() => setIsPlaying(true)}
            className="flex h-16 w-16 items-center justify-center rounded-full bg-blue-700 text-white hover:bg-blue-600 hover:scale-105 active:scale-95 transition shadow-lg z-10 cursor-pointer"
          >
            <i className="fa-solid fa-play text-xl ml-1"></i>
          </button>
          
          <h3 className="mt-4 text-lg font-bold tracking-tight text-white z-10 max-w-md">
            {title || "Module 01: Course Overview & Basic Concepts"}
          </h3>
          <p className="mt-1 text-xs text-blue-400 font-semibold uppercase tracking-widest z-10">
            Click to Start Lecture Video
          </p>
        </div>
      )}
    </div>
  );
}
