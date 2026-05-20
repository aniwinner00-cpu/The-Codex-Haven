const mongoose = require("mongoose");

const bookSchema = new mongoose.Schema(
    {
        status: {
            type: String,
             enum: ["IN", "OUT"],
             default: "IN"
            },
        title: {
            type: String,
            required: true,
        },
        isbn: {
            type: String,
             unique: true
        },
        authors: [{type: mongoose.Schema.Types.ObjectId, ref: "Author"}],

        borrowedBy: {type: mongoose.Schema.Types.ObjectId, ref:"Student"},

        issuedBy: {type: mongoose.Schema.Types.ObjectId, ref:"Attendant"},

        issueDate: {type: Date, default: null},

        returnDate: {type: Date, default: null}
    },
      {
        timestamps: true
    }
);

module.exports = mongoose.model("Book", bookSchema);