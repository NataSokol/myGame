import React, { useState, useEffect, useCallback } from 'react';
import { Input, Button, Progress } from 'antd';
import { Question } from '../../model';

type Props = {
  question: Question;
  onSubmitAnswer: (answer: string) => void;
  handleEndTime: () => void;
};

export const QuestionContent: React.FC<Props> = ({
  question,
  onSubmitAnswer,
  handleEndTime,
}) => {
  const [answer, setAnswer] = useState('');
  const [timeLeft, setTimeLeft] = useState(30);

  const handleSubmit = useCallback(() => {
    onSubmitAnswer(answer);
    setAnswer('');
  }, [answer, onSubmitAnswer]);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);

    const handleBeforeUnload = (event: BeforeUnloadEvent) => {
      handleEndTime();
      event.preventDefault();
      return '';
    };

    window.addEventListener('beforeunload', handleBeforeUnload);

    return () => {
      clearInterval(timer);
      window.removeEventListener('beforeunload', handleBeforeUnload);
    };
  }, [handleEndTime]);

  useEffect(() => {
    if (timeLeft === 0) {
      handleSubmit();
      handleEndTime();
    }
  }, [timeLeft, handleSubmit, handleEndTime]);

  return (
    <div>
      <h2>{question.question}</h2>
      <Progress
        percent={(timeLeft / 30) * 100}
        status='active'
        format={() => `${timeLeft} сек`}
      />
      <Input
        type='text'
        value={answer}
        onChange={(e) => setAnswer(e.target.value)}
        placeholder='Введите ваш ответ'
      />
      <Button type='primary' onClick={handleSubmit}>
        Ответить
      </Button>
    </div>
  );
};
