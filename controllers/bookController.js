const Book = require("../models/bookModel");
const Author = require("../models/authorModel");

//Create book
exports.createBook = async (req, res) => {
  try {

    const { title, isbn, authors } = req.body;

    if (!title || !isbn || !authors) {
      return res.status(400).send("Ensure you fill all required fields");
    }

    // check duplicate ISBN
    const isbnExists = await Book.findOne({ isbn });

    if (isbnExists) {
      return res.status(400).send("ISBN already exists");
    }

    // check authors exist
    const authorsExist = await Author.find({
      _id: { $in: authors }
    });

    if (authorsExist.length !== authors.length) {
      return res.status(404).send("One or more authors not found");
    }

    const book = await Book.create({
      title,
      isbn,
      authors
    });

    res.status(201).json(book);

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

// Get all
exports.getBooks = async (req, res) => {
    const books = await Book.find();
    res.json(books);
};

//GET SINGLE BOOK
exports.getSingleBook = async (req, res) => {

  try {

    const book = await Book.findById(req.params.id)
      .populate("authors")
      .populate("borrowedBy")
      .populate("issuedBy");

    if (!book) {
      return res.status(404).send("Cannot Find Book");
    }

    res.json(book);

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};
