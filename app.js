require("dotenv").config()

const express = require("express")
const { sequelize } = require("./src/config/database.js")
const { routes } = require("./src/routes/index.js")

const app = express()

app.use(express.json())
app.use(express.urlencoded())
app.use("/api/v1", routes)

app.listen(3500, async () => {
    await sequelize.authenticate()
    await sequelize.sync()
    console.log("Server on http://localhost:3500")
})