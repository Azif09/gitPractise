import { DataTypes } from "sequelize";
import { sequelize } from "../config/db.js";

export const User = sequelize.define("User", {

  name: {
    type: DataTypes.STRING(25),
    allowNull: false,
  },

  email: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
  },

  password: {
    type: DataTypes.STRING,
    allowNull: false,
  },

  phone: {
    type: DataTypes.STRING,
    allowNull: false
  },

  otp: {
    type: DataTypes.STRING,
    allowNull: true
  },

  otpExpires: {
    type: DataTypes.DATE,
    allowNull: true
  }

});
