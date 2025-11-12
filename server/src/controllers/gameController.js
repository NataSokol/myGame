const gameService = require('../services/gameService');
const gameQuestionsService = require('../services/gameQuestionService');

async function getAllGames(req, res) {
  try {
    const games = await gameService.getAllGames();
    res.json(games);
  } catch (error) {
    console.error(error);
    res.sendStatus(500);
  }
}

async function createGame(req, res) {
  const userId = res.locals.user.id;

  try {
    const game = await gameService.createGame({ userId });
    res.json(game);
  } catch (error) {
    console.error(error);
    res.sendStatus(500);
  }
}

async function endGame(req, res) {
  const userId = res.locals.user.id;

  try {
    const isGameDeleted = await gameService.endGame(userId);
    isGameDeleted ? res.sendStatus(200) : res.sendStatus(400);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
}

async function getGame(req, res) {
  const userId = res.locals.user.id;

  try {
    const game = await gameService.getGame(userId);
    if (game) {
      res.json(game);
    } else {
      res.sendStatus(404);
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
}

async function updateGame(req, res) {
  const { score, selectedQuestionId } = req.body;
  const userId = res.locals.user.id;

  if (typeof score !== 'number') {
    return res.status(400).json({ message: 'Score must be a number.' });
  }

  try {
    const updatedGame = await gameService.updateGame(score, userId);
    const newEntry = await gameQuestionsService.createGameEntry({
      gameId: updatedGame.id,
      questId: selectedQuestionId,
    });

    if (updatedGame && newEntry) {
      const newGamePopulate = await gameQuestionsService.getAnsweredQuestions(
        userId
      );
      res.json(newGamePopulate);
    } else {
      res.sendStatus(404);
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
}

module.exports = {
  getAllGames,
  createGame,
  endGame,
  getGame,
  updateGame,
};
