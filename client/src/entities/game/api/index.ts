import { axiosInstance } from '@/shared/lib/axiosInstance';
import { Game, GameStatList } from '../model';

export class GameService {
  static async getAllGames(): Promise<GameStatList> {
    const { data } = await axiosInstance.get('/games');
    return data;
  }

  static async createGame(): Promise<Game> {
    const { data } = await axiosInstance.post('/games');
    return data;
  }

  static async endGame(): Promise<void> {
    const { data } = await axiosInstance.put(`/games/endGame`);
    return data;
  }

  static async getGame(): Promise<Game> {
    const { data } = await axiosInstance.get('/game-questions/answered');
    return data;
  }

  static async updateGame({
    score,
    selectedQuestionId,
  }: {
    score: number;
    selectedQuestionId: number;
  }): Promise<Game> {
    const { data } = await axiosInstance.put('/games', {
      score,
      selectedQuestionId,
    });
    return data;
  }
}
