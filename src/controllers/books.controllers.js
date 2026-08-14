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

const getAllBooks = async (req, res) => {
    try {
        const result = await Book.findAll()    //Book.findAll(): va a buscar todos los libros de la tabla.

        res.json({
            ok: true,
            data: result,
        })

    } catch (error) {
        res.status(400).json({
            ok: false,
            message: error.message
        })
    }
}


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


const deleteBook = async (req, res) => {
    const { id } = req.params

    try {
        const result = await Book.findOne({
            where: {
                id
            }
        })

        if (!result) throw new Error("El libro no existe")

        await result.destroy()

        res.json({
            ok: true,
            message: "Libro eliminado correctamente"
        })

    } catch (error) {
        res.status(404).json({
            ok: false,
            message: error.message
        })
    }
}


module.exports = {
    createBook,
    getAllBooks,
    updateBook,
    deleteBook
}


const uploadBookCover = async (req, res) => {
    try {
        if (req.file) throw new Error("No se envió ninguna imagen")

        res.json({
            ok: true,
            message: "Imagen subida correctamente",
            data: {
                filename: req.file.filename,
            }
        })

    } catch (error) {
        res.status(400).json({
            ok: false,
            message: error.message
        })
    }
}