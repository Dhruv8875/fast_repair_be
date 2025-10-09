const express = require('express');

const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

// Routes
app.get('/', (req, res) => res.send('FixFinder API'));
const authRoutes = require('./routes/auth');
app.use('/api/auth', authRoutes);
const requestRoutes = require('./routes/Request')
app.use("/api/requests", requestRoutes);
const technicianRoutes = require('./routes/technicianRoutes')
app.use("/api/technicians", technicianRoutes);
// const geocodeRoutes = require('./routes/geocode');
// app.use('/api/geocode', geocodeRoutes);


module.exports = app;
