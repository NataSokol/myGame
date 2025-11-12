const router = require('express').Router();
const {
  getAllGames,
  createGame,
  endGame,
  getGame,
  updateGame,
} = require('../controllers/gameController');
const { verifyAccessToken } = require('../middlewares/verifyToken');

router.get('/', getAllGames);
router.post('/', verifyAccessToken, createGame);
router.put('/endGame', verifyAccessToken, endGame);
router.put('/', verifyAccessToken, updateGame);
router.get('/current', verifyAccessToken, getGame);

module.exports = router;
