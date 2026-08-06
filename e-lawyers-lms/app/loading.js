'use client';

import React, { useState } from 'react';

export default function Loading() {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-950 font-sans">
      <div className="text-center flex flex-col items-center gap-5">
        {/* Logo Image with spinning ring */}
        <div className="relative flex h-20 w-20 items-center justify-center">
          {/* Outer spinner ring */}
          <div className="absolute inset-[-6px] rounded-full border-3 border-blue-500/10 border-t-blue-500 border-r-indigo-500 animate-spin" />
          {/* Brand logo image */}
          {!imgError ? (
            <img
              src="https://i.ibb.co/k6yL8s4X/Logo-E-Layers-03.png"
              alt="E-Lawyers Logo"
              className="w-20 h-20 rounded-full object-cover border-2 border-blue-500/30 bg-slate-900 shadow-xl"
              onError={() => setImgError(true)}
            />
          ) : (
            <div className="flex w-20 h-20 items-center justify-center rounded-full border-2 border-blue-500/30 bg-slate-900 text-2xl shadow-xl">
              ⚖️
            </div>
          )}
        </div>

        <div>
          <h2 className="text-xl font-black text-white tracking-tighter leading-none">E-LAWYERS</h2>
          <p className="text-[10px] text-blue-400 font-bold uppercase tracking-widest mt-1.5">Academy & Client Portal</p>
        </div>

        {/* Loading dots */}
        <div className="flex gap-1.5 mt-1">
          <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-[bounce_1.2s_infinite_0s]" />
          <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-[bounce_1.2s_infinite_0.2s]" />
          <span className="w-1.5 h-1.5 rounded-full bg-purple-500 animate-[bounce_1.2s_infinite_0.4s]" />
        </div>
      </div>
    </div>
  );
}
