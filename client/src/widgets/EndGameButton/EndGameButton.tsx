import { endGame } from '@/entities/game';
import { useAppDispatch, useAppSelector } from '@/shared/hooks/reduxHooks';
import { Button } from 'antd';
import React from 'react';

export const EndGameButton: React.FC = () => {
  const dispatch = useAppDispatch();
  const { currentGame } = useAppSelector((state) => state.games);

  const handleEndGame = () => {
    if (currentGame) dispatch(endGame(currentGame.id));
  };
  return <Button onClick={handleEndGame}>Завершить игру</Button>;
};
