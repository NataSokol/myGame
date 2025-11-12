import { createAsyncThunk } from '@reduxjs/toolkit';
import { AxiosError } from 'axios';
import { TopicList } from '../model';
import { TopicService } from '.';

enum TOPIC_THUNKS_ACTIONS {
  GET_ALL_TOPICS = 'user/getAllTopics',
}

type RejectValue = {
  message: string;
};

export const getAllTopics = createAsyncThunk<
  TopicList,
  void,
  { rejectValue: RejectValue }
>(TOPIC_THUNKS_ACTIONS.GET_ALL_TOPICS, async (_, { rejectWithValue }) => {
  try {
    return await TopicService.getAllTopics();
  } catch (error) {
    const err = error as AxiosError<{ message: string }>;
    return rejectWithValue({ message: err.message });
  }
});
