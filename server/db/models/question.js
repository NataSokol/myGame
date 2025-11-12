'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Question extends Model {
    static associate({ Topic, Game, GameQuest }) {
      this.belongsTo(Topic, { foreignKey: 'topicId' });
      this.belongsToMany(Game, {
        through: GameQuest,
        foreignKey: 'questId',
      });
    }
  }
  Question.init(
    {
      question: DataTypes.STRING,
      answer: DataTypes.STRING,
      price: DataTypes.INTEGER,
      topicId: DataTypes.INTEGER,
    },
    {
      sequelize,
      modelName: 'Question',
    }
  );
  return Question;
};
