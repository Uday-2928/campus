import React, { useState, useEffect } from 'react';

export function AnimatedTextRotator({ 
  words = [
    "Dream Internships", 
    "Tier-1 Campus Drives", 
    "High-Stipend Fellowships", 
    "Global AI Hackathons", 
    "Autonomous Careers"
  ],
  interval = 2800 
}) {
  const [index, setIndex] = useState(0);
  const [fade, setFade] = useState(true);

  useEffect(() => {
    const timer = setInterval(() => {
      setFade(false);
      setTimeout(() => {
        setIndex((prev) => (prev + 1) % words.length);
        setFade(true);
      }, 300);
    }, interval);

    return () => clearInterval(timer);
  }, [words, interval]);

  return (
    <span className="inline-block relative">
      <span
        className={`inline-block transition-all duration-300 transform font-black ai-gradient-text drop-shadow-sm ${
          fade ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 -translate-y-3 scale-95'
        }`}
      >
        {words[index]}
      </span>
    </span>
  );
}
