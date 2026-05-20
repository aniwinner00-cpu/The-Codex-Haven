const express = require('express');
const router = express.Router();
const authorController = require('../controllers/authorController');



router.post("/createAuthor", authorController.createAuthor);
router.get("/Authors", authorController.getAuthors);


module.exports = router;

