const mongoose = require("mongoose")

const bookSchema = new mongoose.Schema({
    bookName: {
        type: String
    },
    bookAuthor: {
        type: String
    },
    bookImage: {
        type: String
    },
    bookRating: {
        type: Number,
        min: 0,
        max: 10,
        default: 1
    },
    bookPrice: {
        type:Number
    },
    bookGenre: {
        type: [String],
        enum: ['Fantasy', 'Mystery', 'Thriller', 'Non-Fiction', 'History', 'Romance', 'Fiction', 'Science Fiction', 'Biography', 'Children']
    },
    bookDescription: {
        type: String
    }
},{
    timestamps: true
})

const Book = mongoose.model('book', bookSchema)
module.exports = Book