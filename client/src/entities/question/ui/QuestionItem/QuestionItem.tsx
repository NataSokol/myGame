import React from 'react';
import { Question } from '../../model';
import styles from './QuestionItem.module.css';

type Props = {
  question: Question;
  isAnswered: boolean | undefined;
  onClick: () => void;
};

export const QuestionItem: React.FC<Props> = ({
  question,
  isAnswered,
  onClick,
}) => {
  const handleClick = () => {
    if (!isAnswered) {
      onClick();
    }
  };
  return (
    <div className={styles.container} onClick={handleClick}>
      <span>{isAnswered ? '???' : question.price}</span>
    </div>
  );
};
