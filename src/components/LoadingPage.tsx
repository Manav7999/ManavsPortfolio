import { useEffect, useState } from 'react';

const STAGES = ['Developer', 'Designer', 'Editor'] as const;

export function LoadingPage() {
  const [stageIndex, setStageIndex] = useState(0);
  const [charCount, setCharCount] = useState(0);

  const currentWord = STAGES[stageIndex];

  useEffect(() => {
    setCharCount(0);
    const word = STAGES[stageIndex];
    let count = 0;

    const typeTimer = setInterval(() => {
      count += 1;
      setCharCount(count);
      if (count >= word.length) {
        clearInterval(typeTimer);
      }
    }, 65);

    return () => clearInterval(typeTimer);
  }, [stageIndex]);

  useEffect(() => {
    if (stageIndex >= STAGES.length - 1) return;

    const stageTimer = setTimeout(() => {
      setStageIndex((prev) => prev + 1);
    }, 1050);

    return () => clearTimeout(stageTimer);
  }, [stageIndex]);

  return (
    <div className="loading-page" aria-busy="true" aria-label="Loading Manav's Portfolio">
      <div className="loading-role-word" aria-label={currentWord}>
        {currentWord.slice(0, charCount)}
      </div>

      <div className="loading">
        <svg viewBox="0 0 187.3 93.7" height="160px" width="240px" className="svgbox">
          <defs>
            <linearGradient y2="0%" x2="100%" y1="0%" x1="0%" id="gradient">
              <stop stopColor="#009E66" offset="0%" />
              <stop stopColor="#FFFFFF" offset="100%" />
            </linearGradient>
          </defs>

          <path
            stroke="url(#gradient)"
            d="M93.9,46.4c9.3,9.5,13.8,17.9,23.5,17.9s17.5-7.8,17.5-17.5s-7.8-17.6-17.5-17.5c-9.7,0.1-13.3,7.2-22.1,17.1c-8.9,8.8-15.7,17.9-25.4,17.9s-17.5-7.8-17.5-17.5s7.8-17.5,17.5-17.5S86.2,38.6,93.9,46.4z"
          />
        </svg>
      </div>
    </div>
  );
}
