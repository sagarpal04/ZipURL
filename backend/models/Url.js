const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Url = sequelize.define('Url', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  shortId: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
  },
  originalUrl: {
    type: DataTypes.STRING(2048),
    allowNull: false,
  },
  userId: {
    type: DataTypes.INTEGER,
    allowNull: true,
  }
});

module.exports = Url;
