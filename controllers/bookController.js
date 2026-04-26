const Book = require("../models/Book");

exports.getBooks = async (req, res) => {
    const books = await Book.find();
    res.render("index", { books });
};


exports.addForm = (req, res) => {
    res.render("add");
};


exports.addBook = async (req, res) => {
    const newBook = new Book({
        ...req.body,
        image: req.file ? req.file.filename : ""
    });
    await newBook.save();
    res.redirect("/");
};


exports.editForm = async (req, res) => {
    const book = await Book.findById(req.params.id);
    res.render("edit", { book });
};


exports.updateBook = async (req, res) => {
    let data = req.body;
    if(req.file){
        data.image = req.file.filename;
    }
    await Book.findByIdAndUpdate(req.params.id, data);
    res.redirect("/");
};


exports.deleteBook = async (req, res) => {
    await Book.findByIdAndDelete(req.params.id);
    res.redirect("/");
};
