import React from 'react';
import { Fish, Shell } from 'lucide-react';

const MarineBackground = () => {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none">
      {/* Deep ocean gradient background - more cinematic */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a1628] via-[#0d2847] to-[#0f1b35]"></div>
      
      {/* Radial gradient overlay for depth */}
      <div className="absolute inset-0 bg-radial-gradient opacity-40"></div>
      
      {/* Light rays from above */}
      <div className="absolute top-0 left-0 w-full h-full">
        <div className="absolute top-0 left-1/4 w-32 h-full bg-gradient-to-b from-cyan-400/10 to-transparent transform -skew-x-12 animate-light-ray"></div>
        <div className="absolute top-0 left-2/3 w-24 h-full bg-gradient-to-b from-blue-300/10 to-transparent transform skew-x-12 animate-light-ray-delayed"></div>
      </div>

      {/* Floating particles (plankton) */}
      <div className="absolute inset-0">
        {[...Array(30)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-cyan-300/30 rounded-full animate-float-particle"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${8 + Math.random() * 4}s`
            }}
          ></div>
        ))}
      </div>

      {/* Jellyfish animations */}
      <div className="jellyfish jellyfish-1">
        <div className="jellyfish-body"></div>
        <div className="jellyfish-tentacles">
          <div className="tentacle"></div>
          <div className="tentacle"></div>
          <div className="tentacle"></div>
          <div className="tentacle"></div>
        </div>
      </div>

      <div className="jellyfish jellyfish-2">
        <div className="jellyfish-body"></div>
        <div className="jellyfish-tentacles">
          <div className="tentacle"></div>
          <div className="tentacle"></div>
          <div className="tentacle"></div>
        </div>
      </div>

      <div className="jellyfish jellyfish-3">
        <div className="jellyfish-body"></div>
        <div className="jellyfish-tentacles">
          <div className="tentacle"></div>
          <div className="tentacle"></div>
          <div className="tentacle"></div>
          <div className="tentacle"></div>
        </div>
      </div>

      {/* Swimming fish */}
      <div className="absolute top-1/4 left-0 animate-swim-right opacity-60">
        <Fish className="w-8 h-8 text-cyan-400/50" />
      </div>
      <div className="absolute top-1/2 right-0 animate-swim-left opacity-50">
        <Fish className="w-6 h-6 text-blue-300/40" />
      </div>
      <div className="absolute top-3/4 left-0 animate-swim-right-slow opacity-40" style={{ animationDelay: '3s' }}>
        <Fish className="w-10 h-10 text-indigo-300/30" />
      </div>
      <div className="absolute top-1/3 right-0 animate-swim-left-slow opacity-50" style={{ animationDelay: '1.5s' }}>
        <Fish className="w-7 h-7 text-cyan-300/40" />
      </div>

      {/* Bottom coral/seaweed */}
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-blue-950 to-transparent">
        <div className="absolute bottom-0 left-1/4 w-16 h-24 bg-gradient-to-t from-teal-600/30 to-transparent rounded-t-full animate-sway"></div>
        <div className="absolute bottom-0 left-1/2 w-12 h-32 bg-gradient-to-t from-emerald-600/30 to-transparent rounded-t-full animate-sway-delayed"></div>
        <div className="absolute bottom-0 right-1/4 w-20 h-28 bg-gradient-to-t from-teal-700/30 to-transparent rounded-t-full animate-sway" style={{ animationDelay: '0.5s' }}></div>
        <Shell className="absolute bottom-4 left-1/3 w-6 h-6 text-orange-300/20" />
        <Shell className="absolute bottom-6 right-1/3 w-5 h-5 text-pink-300/20" />
      </div>

      {/* Bubble effects */}
      <div className="absolute bottom-20 left-1/4">
        {[...Array(5)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-cyan-100/20 rounded-full animate-bubble"
            style={{
              left: `${i * 20}px`,
              animationDelay: `${i * 0.8}s`
            }}
          ></div>
        ))}
      </div>
    </div>
  );
};

export default MarineBackground;