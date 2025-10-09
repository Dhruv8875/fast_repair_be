const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const Technician = require("../models/Technician");

const router = express.Router();

router.post("/register", async (req, res) => {
  try {
    const { name, email, phone, password, services } = req.body;

    if (!name || !email || !phone || !password || !services) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const existingTech = await Technician.findOne({ email });
    if (existingTech) {
      return res.status(400).json({ message: "Technician already registered" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newTechnician = new Technician({
      name,
      email,
      phone,
      password: hashedPassword,
      services,
    });

    await newTechnician.save();

    const token = jwt.sign({ id: newTechnician._id }, process.env.JWT_SECRET, {
      expiresIn: "7d",
    });

    res.status(201).json({
      message: "Technician registered successfully",
      technician: {
        id: newTechnician._id,
        name: newTechnician.name,
        email: newTechnician.email,
        services: newTechnician.services,
      },
      token,
    });
  } catch (error) {
    console.error("Error registering technician:", error);
    res.status(500).json({ message: "Server error" });
  }
});

router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "Email and password are required" });
    }

    const technician = await Technician.findOne({ email });
    if (!technician) {
      return res.status(404).json({ message: "Technician not found" });
    }

    const isMatch = await bcrypt.compare(password, technician.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    const token = jwt.sign({ id: technician._id }, process.env.JWT_SECRET, {
      expiresIn: "7d",
    });

    res.status(200).json({
      message: "Login successful",
      technician: {
        id: technician._id,
        name: technician.name,
        email: technician.email,
        services: technician.services,
      },
      token,
    });
  } catch (error) {
    console.error("Error logging in technician:", error);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
