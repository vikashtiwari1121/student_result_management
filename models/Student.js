// models/Student.js

const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
  user: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'User', 
    required: true 
  },

  rollNo: {
    type: String,
    required: true,
    unique: true
  },

  class: {   // ✅ ADDED (IMPORTANT)
    type: mongoose.Schema.Types.ObjectId,
    ref: "Class",
    required: true
  },

  course: {
    type: String,
    enum: ["BTECH", "BCA", "MBA"],
    required: true,
  },

  semester: {
    type: Number,
    required: true,
  },

  year: {
    type: Number,
  }

}, { timestamps: true });

module.exports = mongoose.model('Student', studentSchema);