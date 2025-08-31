
const express =  require("express")
const app = express()
const port = 3000
const mongoose = require("mongoose")
require("dotenv").config()

app.use(express.json())

const bookSchema = mongoose.Schema({
    bookName: {
        type: String,
        required: true
    },
    countInStock: {
        type: Number,
        required: true
    }
})

BookModel = mongoose.model("Book", bookSchema)


app.post("/books", async(req, res)=> {
    const newBook = await BookModel.create(req.body)
    res.status(201).json(newBook)
})

app.get("/books", async(req, res) => {
    const bookList = await BookModel.find()
    res.status(200).send(bookList)
})


 app.listen(port, () => {
    console.log(`App Listing on Port ${port}`)
 })



 const connectionString = process.env.CONNECT_STRING

 mongoose
    .connect(connectionString)
    .then(() => console.log("Connected to Mongo DB ^_^"))
    .catch((error) => log(error))