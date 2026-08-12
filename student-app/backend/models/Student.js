
const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema({
  rollNumber: {
    type: String,
    required: true
  },

  name: {
    type: String,
    required: true
  },

  branch: {
    type: String,
    required: true
  },

  email: {
    type: String,
    required: true
  },

  phone: {
    type: String,
    required: true
  },

  semester: {
    type: String,
    required: true
  }
});

module.exports = mongoose.model("Student", studentSchema);
