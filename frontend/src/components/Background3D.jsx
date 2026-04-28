import React, { useEffect, useState } from 'react';

const Background3D = () => {
  return (
    <div className="fixed inset-0 -z-50 w-full h-full overflow-hidden pointer-events-none">
      {/* 1. Gradient Background Layer */}
      <div 
        className="absolute inset-0 w-full h-full transition-colors duration-1000"
        style={{
          background: 'linear-gradient(135deg, #14532d 0%, #22c55e 40%, #86efac 70%, #bbf7d0 100%)',
          backgroundSize: '400% 400%',
          animation: 'gradientAnimation 15s ease infinite',
        }}
      />

       {/* 2. Spline Scene Overlay */}
       {/* Use iframe for the Spline URL provided. Pointer events none so it doesn't block clicks. 
           We scale the iframe slightly larger than the viewport to hide the "Built with Spline" badge 
           in the bottom and right corners. */}
      <iframe 
        src="https://my.spline.design/3dpathslines1copy-VpYGuo5bQSy5I3o7cBU4LZdG/"
        frameBorder="0"
        className="absolute opacity-60 mix-blend-overlay"
        style={{
          width: 'calc(100% + 300px)',
          height: 'calc(100% + 300px)',
          left: '-150px',
          top: '-150px'
        }}
        title="3D Spline Background"
      />

      <style>{`
        @keyframes gradientAnimation {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
      `}</style>
    </div>
  );
};

export default Background3D;
