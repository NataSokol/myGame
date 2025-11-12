import { Question } from '@/entities/question';
import { User } from '@/entities/user';

export interface Game {
  id: number;
  score: number;
  userId: number;
  isActive: boolean;
  Questions: Question[] | [];
  createdAt: Date;
  updatedAt: Date;
}

export interface GameStat extends Game {
  User: User;
}

export type GameList = Game[];
export type GameStatList = GameStat[];
