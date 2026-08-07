const { Author } = require("./authors.models.js");
const { Book } = require("./books.models.js");

Book.belongsTo(Author)
Author.hasMany(Book)

module.exports = {
    Book,
    Author
}