const {Author} = require("../models")

const createAuthor = async (req, res) => {
    const {name, birthday} = req.body

    try {
        const result = await Author.create({
            name,
            birthday,
        })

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

const getAllAuthors = async (req, res) => {
    try {
        const result = await Author.findAll()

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

const updateAuthor = async (req, res) => {
    const {id} = req.params
    const {name, birthday} = req.body

    try {
        const result = await Author.findOne({
            where: {
                author = id
            }
        })

        if (!result) throw new Error("El autor no existe")

        const authorUpdated = await result.update({
            name,
            birthday,
        })

        res.json({
            ok: true,
            data: authorUpdated,
        })

    } catch (error) {
        res.status(404).json({
            ok: false,
            message: error.message
        })
    }
}

const deleteAuthor = async (req, res) => {
    const {id} = req.params

    try {
        const result = await Author.findOne({
            where: {
                id
            }
        })

        if (!result) throw new Error("El autor no existe")

        await result.destroy()

        res.json({
            ok: true,
            message: "Autor eliminado correctamente"
        })

    } catch (error) {
        res.status(404).json({
            ok: false,
            message: error.message
        })
    }
}

module.exports = {
    createAuthor,
    getAllAuthors,
    updateAuthor,
    deleteAuthor
}