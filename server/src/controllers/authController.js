const cookiesConfig = require('../configs/cookiesConfig');
const generateTokens = require('../utils/generateToken');
const axios = require('axios');
const isValidEmail = require('../utils/emailValidate');
const UserService = require('../services/userService');

async function checkEmail(req, res) {
  const { email } = req.body;

  if (!email) {
    return res
      .status(400)
      .json({ exists: false, message: 'Email is required' });
  }

  if (!isValidEmail(email)) {
    return res.status(400).json({ exists: false, message: 'Invalid email' });
  }

  try {
    const { data } = await axios.get(
      `https://api.hunter.io/v2/email-verifier?email=${email
        .toLowerCase()
        .trim()}&api_key=${process.env.HUNTER_IO_API_KEY}`
    );

    if (data.data && data.data.result === 'undeliverable') {
      return res.status(200).json({ exists: false });
    }

    return res.status(200).json({ exists: true });
  } catch (error) {
    console.log('Error checking email', error);
    return res
      .status(500)
      .json({ exists: false, message: 'Internal Server Error' });
  }
}

async function signUp(req, res) {
  const { username, email, password } = req.body;

  if (!(username && email && password)) {
    return res.status(400).json({ message: 'All fields are required' });
  }

  try {
    const user = await UserService.register({
      username,
      email: email.toLowerCase().trim(),
      password,
    });
    const { accessToken, refreshToken } = generateTokens({ user });

    res
      .cookie('refreshToken', refreshToken, cookiesConfig.refresh)
      .json({ user, accessToken });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
}

async function signIn(req, res) {
  const { email, password } = req.body;

  if (!(email && password)) {
    return res.status(400).json({ message: 'All fields are required' });
  }

  try {
    const user = await UserService.login({
      email: email.toLowerCase().trim(),
      password,
    });
    const { accessToken, refreshToken } = generateTokens({ user });

    res
      .cookie('refreshToken', refreshToken, cookiesConfig.refresh)
      .json({ user, accessToken });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
}

async function logout(req, res) {
  try {
    res.clearCookie('refreshToken').sendStatus(200);
  } catch (error) {
    console.error(error);
    res.sendStatus(500);
  }
}

module.exports = {
  signUp,
  signIn,
  logout,
  checkEmail,
};
