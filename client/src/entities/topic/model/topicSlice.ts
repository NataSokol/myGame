import { createSlice } from '@reduxjs/toolkit';
import type { TopicList } from '.';
import { getAllTopics } from '../api/topicThunks';

type TopicSliceType = {
  topics: TopicList | [];
  error: string | null;
  loading: boolean;
};

const initialState: TopicSliceType = {
  topics: [],
  error: null,
  loading: false,
};

const topicSlice = createSlice({
  name: 'topic',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getAllTopics.pending, (state) => {
        state.loading = true;
      })
      .addCase(getAllTopics.rejected, (state) => {
        state.loading = false;
      })
      .addCase(getAllTopics.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
        state.topics = action.payload;
      });
  },
});

export default topicSlice.reducer;
