import React, { useMemo, useState } from 'react';
import styles from './PlayingField.module.css';
import { TopicItem } from '@/entities/topic';
import { useAppDispatch, useAppSelector } from '@/shared/hooks/reduxHooks';
import { Question, QuestionContent } from '@/entities/question';
import { AntDModal } from '@/shared/ui/Modal/Modal';
import { updateGame } from '@/entities/game';
import { message } from 'antd';
import Loader from '@/shared/ui/Loader/Loader';

export const PlayingField: React.FC = () => {
  const dispatch = useAppDispatch();
  const { topics, loading } = useAppSelector((state) => state.topic);
  const { currentGame } = useAppSelector((state) => state.games);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedQuestion, setSelectedQuestion] = useState<Question | null>(
    null
  );

  const answeredQuestionsArray = useMemo(() => {
    return currentGame?.Questions?.map((question) => question.id) || [];
  }, [currentGame]);

  const processedTopics = useMemo(() => {
    return (topics ?? []).map((topic) => {
      const sortedQuestions = (topic.Questions || [])
        .slice()
        .sort((a, b) => a.price - b.price);
      const questionsWithState = sortedQuestions.map((question) => ({
        ...question,
        isAnswered: answeredQuestionsArray.includes(question.id),
      }));
      return { ...topic, Questions: questionsWithState };
    });
  }, [topics, answeredQuestionsArray]);

  const handleQuestionClick = (question: Question) => {
    setIsModalOpen(true);
    setSelectedQuestion(question);
  };

  const handleCloseModal = () => {
    if (selectedQuestion) {
      dispatch(
        updateGame({
          score: -selectedQuestion.price,
          selectedQuestionId: selectedQuestion?.id,
        })
      );
    }
    setIsModalOpen(false);
    setSelectedQuestion(null);
  };

  const handleEndTime = () => {
    if (selectedQuestion) {
      dispatch(
        updateGame({
          score: -selectedQuestion.price,
          selectedQuestionId: selectedQuestion?.id,
        })
      );
    }
    setIsModalOpen(false);
  };

  const handleSubmitAnswer = (answer: string) => {
    if (!selectedQuestion) return;

    if (!answer.trim() && isModalOpen) {
      message.error('Вы не ввели ответ');
      return;
    }

    if (
      selectedQuestion.answer.toLocaleLowerCase().trim() ===
      answer.toLocaleLowerCase().trim()
    ) {
      dispatch(
        updateGame({
          score: selectedQuestion.price,
          selectedQuestionId: selectedQuestion.id,
        })
      );
    } else {
      dispatch(
        updateGame({
          score: -selectedQuestion.price,
          selectedQuestionId: selectedQuestion?.id,
        })
      );
    }
  };

  if (loading) return <Loader />;

  return (
    <div className={styles.container}>
      {processedTopics?.map((topic) => (
        <TopicItem
          topic={topic}
          key={topic.id}
          onQuestionClick={handleQuestionClick}
        />
      ))}
      {selectedQuestion && (
        <AntDModal open={isModalOpen} onClose={handleCloseModal}>
          <QuestionContent
            question={selectedQuestion}
            onSubmitAnswer={handleSubmitAnswer}
            handleEndTime={handleEndTime}
          />
        </AntDModal>
      )}
    </div>
  );
};
