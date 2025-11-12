import { createAsyncThunk } from '@reduxjs/toolkit';
import { AxiosError } from 'axios';
import { GameStatList, Game } from '../model';
import { GameService } from '.';

enum GAME_THUNKS_ACTIONS {
  GET_ALL_GAMES = 'game/getAllGames',
  CREATE_GAME = 'game/createGame',
  END_GAME = 'game/endGame',
  GET_CURRENT_GAME = 'game/getGame',
  UPDATE_GAME = 'game/updateGame',
}

type RejectValue = {
  message: string;
};

export const getAllGames = createAsyncThunk<
  GameStatList,
  void,
  { rejectValue: RejectValue }
>(GAME_THUNKS_ACTIONS.GET_ALL_GAMES, async (_, { rejectWithValue }) => {
  try {
    return await GameService.getAllGames();
  } catch (error) {
    const err = error as AxiosError<{ message: string }>;
    return rejectWithValue({ message: err.message });
  }
});

export const createGame = createAsyncThunk<
  Game,
  void,
  { rejectValue: RejectValue }
>(GAME_THUNKS_ACTIONS.CREATE_GAME, async (_, { rejectWithValue }) => {
  try {
    return await GameService.createGame();
  } catch (error) {
    const err = error as AxiosError<{ message: string }>;
    return rejectWithValue({ message: err.message });
  }
});

export const endGame = createAsyncThunk<
  number,
  number,
  { rejectValue: RejectValue }
>(GAME_THUNKS_ACTIONS.END_GAME, async (id, { rejectWithValue }) => {
  try {
    await GameService.endGame();
    return id;
  } catch (error) {
    const err = error as AxiosError<{ message: string }>;
    return rejectWithValue({ message: err.message });
  }
});

export const getGame = createAsyncThunk<
  Game,
  void,
  { rejectValue: RejectValue }
>(GAME_THUNKS_ACTIONS.GET_CURRENT_GAME, async (_, { rejectWithValue }) => {
  try {
    return await GameService.getGame();
  } catch (error) {
    const err = error as AxiosError<{ message: string }>;
    return rejectWithValue({ message: err.message });
  }
});

export const updateGame = createAsyncThunk<
  Game,
  { score: number; selectedQuestionId: number },
  { rejectValue: RejectValue }
>(
  GAME_THUNKS_ACTIONS.UPDATE_GAME,
  async ({ score, selectedQuestionId }, { rejectWithValue }) => {
    try {
      return await GameService.updateGame({ score, selectedQuestionId });
    } catch (error) {
      const err = error as AxiosError<{ message: string }>;
      return rejectWithValue({ message: err.message });
    }
  }
);
