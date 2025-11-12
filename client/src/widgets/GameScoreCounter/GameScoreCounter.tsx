import { useAppSelector } from '@/shared/hooks/reduxHooks';
import React from 'react';

export const GameScoreCounter: React.FC = () => {
  const { currentGame } = useAppSelector((state) => state.games);
  return <div>{currentGame?.score}</div>;
};
