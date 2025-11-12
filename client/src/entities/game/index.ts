import gamesSlice from './model/gamesSlice';
export { StatItem } from './ui/StatItem';
export type { Game, GameList, GameStat, GameStatList } from './model';
export {
  getAllGames,
  createGame,
  endGame,
  getGame,
  updateGame,
} from './api/gameThunks';
export { gamesSlice };
