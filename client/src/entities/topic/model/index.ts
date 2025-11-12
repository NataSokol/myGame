import { QuestionsList } from '@/entities/question';

export type Topic = {
  id: number;
  title: string;
  Questions: QuestionsList;
  createdAt: Date;
  updatedAt: Date;
};

export type TopicList = Topic[];
