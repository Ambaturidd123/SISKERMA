"use strict";
const bcrypt = require("bcrypt");

module.exports = {
async up(queryInterface, Sequelize) {
    const hashedSuperadmin = await bcrypt.hash("super123", 10);
    const hashedAdmin = await bcrypt.hash("admin123", 10);
    const hashedUser = await bcrypt.hash("user123", 10);

    await queryInterface.bulkInsert("Users", [
    {
        username: "superadmin",
        password: hashedSuperadmin,
        role: "superadmin",
        createdAt: new Date(),
        updatedAt: new Date(),
    },
    {
        username: "admin",
        password: hashedAdmin,
        role: "admin",
        createdAt: new Date(),
        updatedAt: new Date(),
    },
    {
        username: "user",
        password: hashedUser,
        role: "user",
        createdAt: new Date(),
        updatedAt: new Date(),
    },
    ]);
},

async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete("Users", null, {});
},
};
