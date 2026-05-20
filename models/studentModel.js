const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
 firstName: {
    type: String,
    required: true,
    trim: true
  },
  middleName: {
    type: String,
    trim: true
  },
  lastName: {
    type: String,
     required: true,
    trim: true
  },
  fullName: {
    type: String,
    trim: true
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true,
    match: [/^\S+@\S+\.\S+$/, "Please use a valid email address"]
  }
 
}, { timestamps: true });

studentSchema.pre("save", function() {
  this.fullName = `${this.firstName} ${this.middleName || ""} ${this.lastName}`
    .replace(/\s+/g, " ")
    .trim();
    next();
});

module.exports = mongoose.model("Student", studentSchema);
