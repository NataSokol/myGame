import React from 'react';
import { useAppSelector } from '@/shared/hooks/reduxHooks';
import { StatItem } from '@/entities/game';

export const GameStat: React.FC = () => {
  const { stat } = useAppSelector((state) => state.games);

  return (
    <div>
      {stat.map((game) => (
        <StatItem key={game.id} game={game} />
      ))}
    </div>
  );
};
