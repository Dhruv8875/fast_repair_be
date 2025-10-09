const express = require("express");
const { getAddressFromCoordinates } = require("../utils/geocode");
const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const { lat, lng } = req.query;

    if (!lat || !lng) {
      return res.status(400).json({ error: "Latitude and Longitude required" });
    }

    const address = await getAddressFromCoordinates(lat, lng);

    if (!address) {
      return res.status(400).json({ error: "Unable to fetch address" });
    }

    res.json({ address });
  } catch (error) {
    console.error("Geocoding route error:", error);
    res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;
