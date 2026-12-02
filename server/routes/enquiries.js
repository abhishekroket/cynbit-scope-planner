const express = require("express");
const Enquiry = require("../models/Enquiry");

const router = express.Router();
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

router.post("/", async (req, res) => {
  try {
    const { name, email, company, message, blueprint } = req.body;

    if (!name || !name.trim()) {
      return res.status(400).json({ error: "Name is required." });
    }
    if (!email || !emailRegex.test(email)) {
      return res.status(400).json({ error: "A valid email is required." });
    }
    if (!blueprint || !blueprint.projectType || !blueprint.budget || !blueprint.timeline) {
      return res.status(400).json({ error: "Project blueprint is incomplete." });
    }

    const enquiry = await Enquiry.create({ name, email, company, message, blueprint });
    res.status(201).json({ id: enquiry._id, message: "Enquiry received." });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Something went wrong. Please try again." });
  }
});

module.exports = router;