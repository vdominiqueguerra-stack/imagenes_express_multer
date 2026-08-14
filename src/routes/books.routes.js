const { Router } = require("express");
const {
    createBook,
    deleteBook,
    getAllBooks,
    updateBook
} = require("../controllers/books.controllers");

const route = Router()

route.post("/", createBook) 
route.delete("/:id", deleteBook) 
route.get("/", getAllBooks) 
route.put("/:id", updateBook) 


module.exports = {
    bookRoutes: route
}

