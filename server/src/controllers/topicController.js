const TopicService = require('../services/topicService');

async function getAllTopicsWithQuestions(req, res) {
  try {
    const topics = await TopicService.getAllTopicsWithQuestions();
    res.json(topics);
  } catch (error) {
    console.error(error);
    res.sendStatus(500);
  }
}

module.exports = {
  getAllTopicsWithQuestions,
};
