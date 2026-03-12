const axios = require("axios");

const getPoliceStations = async (req, res) => {
  const { lat, lng } = req.query;

  try {
    const url = `https://overpass.kumi.systems/api/interpreter?data=[out:json];node["amenity"="police"](around:2000,${lat},${lng});out;`;

    const response = await axios.get(url);

    res.json(response.data);
  } catch (error) {
    res.status(500).json({
      message: "Unable to fetch police stations right now",
      error: error.message
    });
  }
};

module.exports = { getPoliceStations }; 