const mongoose = require('mongoose');

const attendantSchema = new mongoose.Schema({
  firstName: {
    type: String,
    required: true,
    trim: true
  },
  lastName: {
    type: String,
     required: true,
    trim: true
  },
  
 
}, { timestamps: true });

attendantSchema.pre("save", function() {
  this.fullName = `${this.firstName} ${this.lastName}`
    .replace(/\s+/g, " ")
    .trim();
    next();
});

module.exports = mongoose.model("Attendant", attendantSchema);
