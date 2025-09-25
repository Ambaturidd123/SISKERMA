"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
class User extends Model {
    static associate(models) {
      // relasi kalau nanti ada
    }
}
User.init(
    {
    username: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
    },
    password: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    role: {
        type: DataTypes.ENUM("superadmin", "admin", "user"),
        allowNull: false,
        defaultValue: "user",
    },
    },
    {
    sequelize,
    modelName: "User",
    }
);
return User;
};
