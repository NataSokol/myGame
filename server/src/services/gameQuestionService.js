const { Game, Question, GameQuest } = require('../../db/models');

class GameQuestionsService {
  async getAnsweredQuestions(userId) {
    try {
      const activeGame = await Game.findOne({
        where: {
          userId,
          isActive: true,
        },
        include: [
          {
            model: Question,
            through: {
              attributes: [],
            },
            attributes: ['id', 'question'],
          },
        ],
      });

      if (!activeGame) {
        throw new Error('No active game found for this user.');
      }

      return activeGame;
    } catch (error) {
      console.error(error);
      throw error;
    }
  }

  async createGameEntry({ gameId, questId }) {
    try {
      const newEntry = await GameQuest.create({ gameId, questId });

      if (!newEntry) {
        throw new Error('Error to creating game entry');
      }

      return newEntry;
    } catch (error) {
      console.error(error);
      throw error;
    }
  }
}

module.exports = new GameQuestionsService();
