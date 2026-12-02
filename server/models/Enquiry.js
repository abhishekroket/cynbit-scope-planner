const mongoose = require("mongoose");

const enquirySchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 100 },
    email: { type: String, required: true, trim: true, lowercase: true },
    company: { type: String, trim: true, maxlength: 100 },
    message: { type: String, trim: true, maxlength: 1000 },
    blueprint: {
      projectType: { type: String, required: true },
      features: [String],
      budget: { type: String, required: true },
      timeline: { type: String, required: true },
      estimateMin: Number,
      estimateMax: Number,
      weeks: Number,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Enquiry", enquirySchema);