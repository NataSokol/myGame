const { Topic, Question } = require('../../db/models');

class TopicService extends Topic {
  static async getAllTopicsWithQuestions() {
    try {
      return await Topic.findAll({
        include: [
          {
            model: Question,
          },
        ],
      });
    } catch (error) {
      console.error(error);
      throw new Error('Failed to retrieve topics with questions.');
    }
  }
}

module.exports = TopicService;
