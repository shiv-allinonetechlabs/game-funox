import { gameFavoriteData, gamesCategoriesButtons } from '@/constants';
import GameDetails from './_components/game-details';
import './game-details.css';
export default async function GameDetailsPage({ params }) {
  const { id } = await params; // ✅ await params
  console.log(id);
  return (
    <GameDetails
      id={id}
      gameFavoriteData={gameFavoriteData}
      gamesCategoriesButtons={gamesCategoriesButtons}
    />
  );
}
