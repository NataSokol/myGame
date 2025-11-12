const { User } = require('../../db/models');
const bcrypt = require('bcrypt');

class UserService extends User {
  static async register({ username, email, password }) {
    const hashedPassword = await bcrypt.hash(password, 10);
    const [user, isCreated] = await this.findOrCreate({
      where: { email },
      defaults: { username, email, password: hashedPassword },
    });

    if (!isCreated) {
      throw new Error('User already exists');
    }

    const plainUser = user.get();
    delete plainUser.password;

    return plainUser;
  }

  static async login({ email, password }) {
    const user = await this.findOne({ where: { email } });
    if (!user) throw new Error('User not found');

    const isCorrectPassword = await bcrypt.compare(password, user.password);
    if (!isCorrectPassword) throw new Error('Incorrect email or password');

    const plainUser = user.get();
    delete plainUser.password;

    return plainUser;
  }
}

module.exports = UserService;
