const { Game, GameQuest, User } = require('../../db/models');

class GameService {
  async getAllGames() {
    try {
      return await Game.findAll({
        include: [{ model: User, attributes: ['username', 'email'] }],
      });
    } catch (error) {
      console.error(error);
    }
  }

  async createGame({ userId }) {
    try {
      return await Game.create({ score: 0, userId });
    } catch (error) {
      console.error(error);
    }
  }

  async endGame(userId) {
    try {
      const game = await Game.findOne({ where: { userId, isActive: true } });
      if (game && game.userId === userId) {
        game.isActive = false;
        await game.save();

        await GameQuest.destroy({ where: { gameId: game.id } });
        return game;
      } else {
        return null;
      }
    } catch (error) {
      console.error(error);
    }
  }

  async getGame(userId) {
    try {
      return await Game.findOne({ where: { userId, isActive: true } });
    } catch (error) {
      console.error(error);
    }
  }

  async updateGame(score, userId) {
    try {
      const game = await Game.findOne({ where: { userId, isActive: true } });
      if (game && game.userId === userId) {
        game.score += score;
        await game.save();
        return game;
      } else {
        return null;
      }
    } catch (error) {
      console.error(error);
    }
  }
}

module.exports = new GameService();
