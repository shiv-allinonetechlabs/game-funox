'use client';
import { gamesData } from '@/constants';
import { Link } from '@/i18n/routing';
import { useEffect, useState } from 'react';

export default function GamePortal() {
  const [games, setGames] = useState([]);
  const [filteredGames, setFilteredGames] = useState([]);
  const [currentCategory, setCurrentCategory] = useState('all');
  const [search, setSearch] = useState('');
  const [activeGame, setActiveGame] = useState(null);

  useEffect(() => {
    setGames(gamesData);
    setFilteredGames(gamesData);
  }, []);

  return (
    <div className="games-grid">
      {filteredGames.map(game => (
        <Link
          key={game.id}
          className={`game-card ${game.size} ${game.specialClass || ''}`}
          href={game.path}
        >
          <div
            className="game-image"
            style={{ backgroundImage: `url(${game.image})` }}
          >
            <div className="game-info">
              <span className="game-title">{game.title}</span>
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
}
