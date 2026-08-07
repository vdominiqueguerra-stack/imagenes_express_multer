const { Router } = require("express");
const {
    createBook,
    deleteBook,
    getAllBooks,
    updateBook
} = require("../controllers/books.controllers");

const route = Router()

route.post("/", createBook) // api/v1/books/
route.delete("/:id", deleteBook) // api/v1/books/:id
route.get("/", getAllBooks) // api/v1/books/
route.put("/:id", updateBook) // api/v1/books/:id


module.exports = {
    bookRoutes: route
}