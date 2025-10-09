const axios = require("axios");

async function getAddressFromCoordinates(lat, lng) {
  try {
    const apiKey = process.env.GOOGLE_MAPS_API_KEY;
    const url = `https://maps.googleapis.com/maps/api/geocode/json?latlng=${lat},${lng}&key=${apiKey}`;
    const response = await axios.get(url);
    console.log("Google Response:", response.data); 

    if (response.data.status === "OK") {
      return response.data.results[0].formatted_address;
    } else {
      return null;
    }
  } catch (error) {
    console.error("Geocoding error:", error.message);
    return null;
  }
}

module.exports = { getAddressFromCoordinates }; 