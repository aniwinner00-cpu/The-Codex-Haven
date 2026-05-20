
const Author = require("../models/authorModel");


//Create author
exports.createAuthor = async (req, res) => {
  try {

    const { name, bio } = req.body;

    if (!name || !bio) {
      return res.status(400).send("Ensure you fill all required fields");
    }



    const author = await Author.create({
      name,
      bio
    });

    res.status(201).json(author);

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

//Get all Authors
exports.getAuthors = async (req, res) => {
    const authors = await Author.find();
    res.json(authors);
};
