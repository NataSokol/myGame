import { useAppSelector } from '@/shared/hooks/reduxHooks';
import Loader from '@/shared/ui/Loader/Loader';
import { EndGameButton } from '@/widgets/EndGameButton';
import { GameScoreCounter } from '@/widgets/GameScoreCounter';
import { PlayingField } from '@/widgets/PlayingField';
import { StartGameButton } from '@/widgets/StartGameButton';
import React from 'react';

export const GameController: React.FC = () => {
  const { currentGame, loading } = useAppSelector((state) => state.games);

  if (loading) {
    return (
      <div>
        <Loader />
      </div>
    );
  }

  if (!currentGame && !loading) {
    return (
      <div>
        <StartGameButton />
      </div>
    );
  }

  return (
    <div>
      <GameScoreCounter />
      <PlayingField />
      <EndGameButton />
    </div>
  );
};
