const gameQuestionsService = require('../services/gameQuestionService');

async function getAnsweredQuestions(req, res) {
  try {
    const userId = res.locals.user.id;
    const answeredQuestions = await gameQuestionsService.getAnsweredQuestions(
      userId
    );
    res.json(answeredQuestions);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Failed to retrieve answered questions.' });
  }
}

module.exports = {
  getAnsweredQuestions,
};
