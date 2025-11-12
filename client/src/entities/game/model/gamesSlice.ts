import { createSlice } from '@reduxjs/toolkit';
import { Game, GameStatList } from '.';
import {
  getAllGames,
  createGame,
  endGame,
  getGame,
  updateGame,
} from '../api/gameThunks';
import { message } from 'antd';

type TopicSliceType = {
  stat: GameStatList | [];
  currentGame: Game | null;
  error: string | null;
  loading: boolean;
};

const initialState: TopicSliceType = {
  stat: [],
  currentGame: null,
  error: null,
  loading: false,
};

const gamesSlice = createSlice({
  name: 'games',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getAllGames.pending, (state) => {
        state.loading = true;
      })
      .addCase(getAllGames.rejected, (state) => {
        state.loading = false;
      })
      .addCase(getAllGames.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
        state.stat = action.payload;
      })
      .addCase(createGame.pending, (state) => {
        state.loading = true;
      })
      .addCase(createGame.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message || 'Error to create game';
        message.error(state.error);
      })
      .addCase(createGame.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
        state.currentGame = action.payload;
      })
      .addCase(endGame.pending, (state) => {
        state.loading = true;
      })
      .addCase(endGame.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message || 'Error to end game';
        message.error(state.error);
      })
      .addCase(endGame.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
        state.stat = [...state.stat].map((game) =>
          game.id === action.payload ? { ...game, isActive: false } : game
        );
        state.currentGame = null;
      })
      .addCase(getGame.pending, (state) => {
        state.loading = true;
      })
      .addCase(getGame.rejected, (state) => {
        state.loading = false;
      })
      .addCase(getGame.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
        state.currentGame = action.payload;
      })
      .addCase(updateGame.pending, (state) => {
        state.loading = true;
      })
      .addCase(updateGame.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message || 'Error to update game';
        message.error(state.error);
      })
      .addCase(updateGame.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
        state.currentGame = action.payload;
        state.stat = [...state.stat].map((game) =>
          game.id === action.payload.id
            ? { ...game, score: action.payload.score }
            : game
        );
      });
  },
});

export default gamesSlice.reducer;
