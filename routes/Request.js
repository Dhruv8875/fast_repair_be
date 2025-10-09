const express = require("express");
const Request = require("../models/request");

const router = express.Router();

router.post("/Raise_request", async (req, res) => {
  try {
    const { userId, serviceType, issue, location, email, phone, name } = req.body;

    if (!userId || !serviceType || !issue || !location) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const newRequest = new Request({
      userId,
      serviceType,
      issue,
      location,
      email,
      phone,
      name
    });

    await newRequest.save();

    res.status(201).json({
      message: "Request created successfully",
      request: newRequest,
    });
  } catch (error) {
    console.error("Error creating request:", error);
    res.status(500).json({ message: "Server error" });
  }
});


router.get("/Get_All_request", async (req, res) => {
  try {
    const requests = await Request.find().populate("userId", "name email");
    res.json(requests);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
