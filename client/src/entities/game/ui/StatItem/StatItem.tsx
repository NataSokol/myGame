import React from 'react';
import styles from './StatItem.module.css';
import { GameStat } from '../../model';

type Props = {
  game: GameStat;
};

export const StatItem: React.FC<Props> = ({ game }) => {
  return (
    <div className={styles.container}>
      <h1>{game.score}</h1>
      <h1>{game.User.username}</h1>
    </div>
  );
};
