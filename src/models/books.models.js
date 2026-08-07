const { DataTypes } = require("sequelize")
const { sequelize } = require("../config/database.js")

const Book = sequelize.define("Book", {
    title: {
        type: DataTypes.STRING,
        allowNull: false
    },
    release_year: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    isbn: {
        type: DataTypes.INTEGER,
        allowNull: false,
        unique: true,
        validate: {
            max: 9999999999999,
        }
    }
})

module.exports = {
    Book
}