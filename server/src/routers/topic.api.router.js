const router = require('express').Router();
const { getAllTopicsWithQuestions } = require('../controllers/topicController');

router.get('/', getAllTopicsWithQuestions);

module.exports = router;
