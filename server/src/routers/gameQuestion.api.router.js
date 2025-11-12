const router = require('express').Router();
const {
  getAnsweredQuestions,
} = require('../controllers/gameQuestionController');
const { verifyAccessToken } = require('../middlewares/verifyToken');

router.get('/answered', verifyAccessToken, getAnsweredQuestions);

module.exports = router;
