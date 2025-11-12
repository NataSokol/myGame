'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class GameQuest extends Model {
    static associate() {}
  }
  GameQuest.init(
    {
      gameId: DataTypes.INTEGER,
      questId: DataTypes.INTEGER,
    },
    {
      sequelize,
      modelName: 'GameQuest',
    }
  );
  return GameQuest;
};
