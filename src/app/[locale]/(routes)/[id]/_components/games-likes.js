'use client';
import SvgFullScreen from '@/assets/svgs/fullScreen';
import SvgReport from '@/assets/svgs/report';
import SvgThumbsDown from '@/assets/svgs/thumbsDown';
import SvgThumbsUp from '@/assets/svgs/thumbsUp';
import { useState } from 'react';

const GamesLikes = () => {
  const [active, setActive] = useState({
    like: false,
    dislike: false,
    report: false,
  });

  // Handle button click
  const handleClick = type => {
    setActive(prev => ({
      ...prev,
      [type]: !prev[type],
    }));
  };

  const handleFullScreen = () => {
    window.toggleFullScreen?.();
  };

  return (
    <ul className="games-likes">
      <li>
        <button
          onClick={() => handleClick('like')}
          className={active.like ? 'active' : ''}
          aria-label="Like"
        >
          <SvgThumbsUp />
        </button>
      </li>

      <li>
        <button
          onClick={() => handleClick('dislike')}
          className={active.dislike ? 'active' : ''}
          aria-label="Dislike"
        >
          <SvgThumbsDown />
        </button>
      </li>

      <li>
        <button
          onClick={() => handleClick('report')}
          className={active.report ? 'active' : ''}
          aria-label="Report"
        >
          <SvgReport />
        </button>
      </li>

      <li>
        <button onClick={handleFullScreen} aria-label="Fullscreen">
          <SvgFullScreen />
        </button>
      </li>
    </ul>
  );
};

export default GamesLikes;
