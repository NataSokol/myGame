import { GameStat } from '@/widgets/GameStat';
import React from 'react';

export const HomePage: React.FC = () => {
  return (
    <h1>
      Home Page
      <GameStat />
    </h1>
  );
};
