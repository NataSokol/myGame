import React from 'react';
import styles from './TopicItem.module.css';
import { Topic } from '../../model';
import { Question, QuestionItem } from '@/entities/question';

type Props = {
  topic: Topic;
  onQuestionClick: (question: Question) => void;
};

export const TopicItem: React.FC<Props> = ({ topic, onQuestionClick }) => {
  return (
    <div className={styles.container}>
      <span className={styles.title}>{topic.title}</span>
      <div className={styles.questionsContainer}>
        {topic.Questions.map((question) => (
          <QuestionItem
            key={question.id}
            question={question}
            isAnswered={question.isAnswered}
            onClick={() => onQuestionClick(question)}
          />
        ))}
      </div>
    </div>
  );
};
