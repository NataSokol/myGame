const router = require('express').Router();
const authRouter = require('./auth.api.router');
const tokenRouter = require('./token.api.router');
const gamesRouter = require('./game.api.router');
const topicsRouter = require('./topic.api.router');
const gameQuestionsRouter = require('./gameQuestion.api.router');

router.use('/tokens', tokenRouter);
router.use('/auth', authRouter);
router.use('/topics', topicsRouter);
router.use('/games', gamesRouter);
router.use('/game-questions', gameQuestionsRouter);

module.exports = router;
