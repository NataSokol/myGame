const router = require('express').Router();
const { signUp, signIn, logout, checkEmail } = require('../controllers/authController');

router.post('/checkEmail', checkEmail);
router.post('/signup', signUp);
router.post('/signin', signIn);
router.get('/logout', logout);

module.exports = router;
