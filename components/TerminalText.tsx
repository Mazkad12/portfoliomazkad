"use client";

import { useState, useEffect } from 'react';

export const TerminalText = ({ text }: { text: string }) => {
  const [displayedText, setDisplayedText] = useState('');
  const [index, setIndex] = useState(0);
  const [showCursor, setShowCursor] = useState(true);

  useEffect(() => {
    if (index < text.length) {
      const timeout = setTimeout(() => {
        setDisplayedText((prev) => prev + text[index]);
        setIndex((prev) => prev + 1);
      }, 100 + Math.random() * 50); // Randomize typing speed slightly
      return () => clearTimeout(timeout);
    }
  }, [index, text]);

  useEffect(() => {
    // Blinking cursor effect
    const cursorInterval = setInterval(() => {
      setShowCursor((prev) => !prev);
    }, 530);
    return () => clearInterval(cursorInterval);
  }, []);

  return (
    <span className="inline-flex items-center font-mono tracking-tight">
      <span className="text-green-500 mr-3 md:mr-4 font-bold select-none">{`>`}</span>
      <span className="text-gray-900 dark:text-gray-100">
        {displayedText}
      </span>
      <span 
        className={`inline-block w-[0.4em] h-[1.1em] ml-1 bg-gray-900 dark:bg-green-500 translate-y-[0.1em] ${showCursor ? 'opacity-100' : 'opacity-0'}`} 
      />
    </span>
  );
};
