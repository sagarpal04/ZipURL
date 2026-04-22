const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Click = sequelize.define('Click', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  shortId: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  country: {
    type: DataTypes.STRING,
    defaultValue: 'Unknown',
  },
  city: {
    type: DataTypes.STRING,
    defaultValue: 'Unknown',
  },
  time: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW,
  }
});

module.exports = Click;
