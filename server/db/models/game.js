'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Game extends Model {
    static associate({ User, Question, GameQuest }) {
      this.belongsTo(User, { foreignKey: 'userId' });
      this.belongsToMany(Question, {
        through: GameQuest,
        foreignKey: 'gameId',
      });
    }
  }
  Game.init(
    {
      score: DataTypes.INTEGER,
      userId: DataTypes.INTEGER,
      isActive: DataTypes.BOOLEAN,
    },
    {
      sequelize,
      modelName: 'Game',
    }
  );
  return Game;
};
