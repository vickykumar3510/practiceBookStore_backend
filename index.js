const express = require("express")
const cors = require("cors")
const jwt = require("jsonwebtoken")
const bcryptjs = require("bcryptjs")
require('dotenv').config()
const Book = require("./models/books.model")
const User = require("./models/user.model")
const connectDB = require("./db/db.connect")

const app = express()
connectDB()

app.use(express())
app.use(cors())

const JWT_SECRET = process.env.JWT_SECRET


//checking api
app.get('/', (req, res) => {
    res.send("API is working")
})

//middleware

const verifyJWT = (req, res, next) => {
    const authHeader = req.headers['authorization']
    if(!authHeader){
        return res.status(400).json({message: "No token provided"})
    }

    const token = authHeader.split(' ')[1]
    if(!token){
        return res.status(400).json({message: "Malware token"})
    }

    try{
        const decodedToken = jwt.verify(token, JWT_SECRET)
        req.user = decodedToken
        next()

    }catch(error){
        return res.status(500).json({message: "Invalid token"})
    }
}

//post a book

async function postBook(item){
    try{
        const book = await new Book(item)
        return book.save()

    }catch(error){
        throw error
    }
}

app.post('/book', async(req, res) => {
    try{
        const newBook = await postBook(req.body)
        if(newBook){
            return res.status(201).json({message: "Book added", item: newBook})
        } else {
            return res.status(400).json({message: "Error while adding the book."})
        }
        
    }catch(error){
        return res.status(500).json({message: "Server error while adding the book", error: error.message})
    }
})

//get all book

async function getAllBooks(){
    try{
        const Book = await Book.find()
        return Book

    }catch(error){
        throw error
    }
}

app.get('/books', async(req, res) => {
    try{
        const allBooks = await getAllBooks()
        if(allBooks.length !== 0){
            return res.status(200).json(allBooks)
        } else {
            return res.status(404).json({message: "No book found."})
        }

    }catch(error){
        return res.status(500).json({message: "Server error while fetching the books", error: error.message})
    }
})

//get book by genre

async function getBookByGenre(byGenre){
    try{
        const book = await Book.find({bookGenre: byGenre})
        return book

    }catch(error){
        throw error
    }
}

app.get('/books/bookGenre/:byGenre', async(req, res) => {
    try{
        const genreBook = await getBookByGenre(req.params.byGenre)
        if(genreBook.length !== 0){
            return res.status(200).json(genreBook)
        } else{
            return res.status(400).json({message: "No book found."})
        }

    }catch(error){
        return res.status(500).json({message: "Server error while finding book", error: error.message})
    }
})

//get book by author

async function getBookByAuthor(byAuthor){
    try{
        const book = await Book.find({bookAuthor: byAuthor})
        return book
    }catch(error){
        throw error
    }
}

app.get('/books/bookAuthor/:byAuthor', async(req, res) => {
    try{
        const authorBook = await getBookByAuthor(req.params.byAuthor)
        if(authorBook.length !== 0){
            return res.status(200).json(authorBook)
        } else{
            return res.status(404).json({message: "No book found."})
        }
    }catch(error){
        return res.status(500).json({message: "Server error while finding book", error: error.message})
    }
})


//update book by id

async function updateBook(id, dataToUpdate){
    try{
        const book = await Book.findByIdAndUpdate(id, dataToUpdate, {new: true, runValidator: true})
        return book

    }catch(error){
        throw error
    }
}

app.post('/books/:id', async(req, res) => {
    try{
        const updated = await updateBook(req.params.id, req.body)
        if(updated){
            return res.status(200).json({message: "Book has been updated", item: updated})
        } else {
            return res.status(404).json({message: "Book not found"})
        }
        
    }catch(error){
        return res.status(500).json({message: "Server error while udpating the book", error: error.message})
    }
})

//delete book
async function deleteBook(id, item){
    try{
        const book = await Book.findByIdAndDelete(id, item)
        return book

    }catch(error){
        throw error
    }
}

app.delete('/books/:id', async(req, res) => {
    try{
        const deleted = await deleteBook(req.params.id, req.body)
        if(deleted){
            return res.status(200).json({message: "Book is deleted successfully", item: deleted})
        } else {
            return res.status(404).json({message: "Book not found."})
        }

    }catch(error){
        return res.status(500).json({message: "Server error while deleting the book", error: error.message})
    }
})

//signup


//login


//separate data for each user



const PORT = process.env.PORT || 3000
app.listen(PORT, () => {
    console.log(`Server is running on the PORT, ${PORT}`)
})