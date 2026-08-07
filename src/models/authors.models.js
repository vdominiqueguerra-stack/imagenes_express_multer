const { DataTypes } = require("sequelize")
const { sequelize } = require("../config/database.js")

const Author = sequelize.define("Author", {
    name: {
        type: DataTypes.STRING,
        defaultValue: "Anonimo"
    },
    birthday: {
        type: DataTypes.DATE,
        allowNull: true
    }
})

module.exports = {
    Author
}