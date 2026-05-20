const express = require('express');
const router = express.Router();
const bookController = require('../controllers/bookController');



router.post("/createBook", bookController.createBook);
router.get("/Books", bookController.getBooks);
router.get("/:id", bookController.getSingleBook);

module.exports = router;

