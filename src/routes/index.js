const { Router } = require("express");
const { bookRoutes } = require("./books.routes.js");

const routes = Router()

routes.use("/books", bookRoutes) // => /api/v1/books/...

module.exports = {
    routes
}