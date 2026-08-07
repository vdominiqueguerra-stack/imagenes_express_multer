const { Book } = require("../models")

const createBook = async (req, res) => {
    const { title, release_year, isbn } = req.body

    try {
        if (!title || !release_year || !isbn) throw new Error("Completa todos los campos");

        const result = await Book.create({
            title,
            release_year,
            isbn
        })

        res.json({
            ok: true,
            data: result
        })

    } catch (error) {
        if (error.original?.code === '23505') {
            return res.status(400).json({
                ok: false,
                message: `Error de validación, el ${error.errors[0].path} ya existe`
            })
        }
        res.status(400).json({
            ok: false,
            message: error.message || "ocurrió un error"
        })
    }
}

const getAllBooks = () => { }

const updateBook = async (req, res) => {
    const { id } = req.params
    const { title, release_year, isbn } = req.body

    try {
        const result = await Book.findOne({
            where: {
                id
            }
        })

        if (!result) throw new Error("El libro no existe")

        const bookUpdated = await result.update({
            title,
            release_year,
            isbn
        })

        res.json({
            ok: true,
            data: bookUpdated
        })

    } catch (error) {
        console.log(error)

        res.status(404).json({
            ok: false,
            message: error.message
        })
    }

}

const deleteBook = () => { }

module.exports = {
    createBook,
    getAllBooks,
    updateBook,
    deleteBook
}