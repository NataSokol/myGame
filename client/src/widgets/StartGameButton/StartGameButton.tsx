import React from 'react';
import { Button } from 'antd';
import { useAppDispatch } from '@/shared/hooks/reduxHooks';
import { createGame, getGame } from '@/entities/game';

export const StartGameButton: React.FC = () => {
  const dispatch = useAppDispatch();

  const handleStartGame = async () => {
    try {
      await dispatch(createGame()).unwrap();
      dispatch(getGame());
    } catch (error) {
      console.error('Failed to create game:', error);
    }
  };

  return <Button onClick={handleStartGame}>Начать игру</Button>;
};
