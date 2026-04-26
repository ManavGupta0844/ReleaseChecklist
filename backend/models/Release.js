import { DataTypes } from "sequelize";
import { sequelize } from "../config/db.js";

export const Release = sequelize.define("Release", {
  name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  date: {
    type: DataTypes.DATE,
    allowNull: false,
  },
  additionalInfo: {
    type: DataTypes.TEXT,
  },
  steps: {
    type: DataTypes.JSON, // array of booleans
    defaultValue: [false, false, false, false, false, false, false],
  },
});