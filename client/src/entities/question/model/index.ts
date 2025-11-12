export type Question = {
  id: number;
  question: string;
  answer: string;
  price: number;
  topicId: number;
  createdAt: Date;
  updatedAt: Date;
  isAnswered?: boolean;
};

export type QuestionsList = Question[];
