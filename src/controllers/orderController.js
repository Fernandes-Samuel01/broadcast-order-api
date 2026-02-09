const Driver = require("../models/Driver");

// Dummy nearby pincode logic
const getNearbyPincodes = (orderPincode) => {
  return [
    orderPincode,
    orderPincode + 1,
    orderPincode + 2,
  ];
};

const broadcastOrder = async (req, res) => {
  try {
    const { orderPincode } = req.body;

    if (!orderPincode) {
      return res.status(400).json({
        message: "orderPincode is required",
      });
    }

    const nearbyPincodes = getNearbyPincodes(orderPincode);

    const drivers = await Driver.find({
      zipCodes: { $in: nearbyPincodes },
    });

    res.json({
      message: "Drivers found successfully",
      nearbyPincodes,
      drivers,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { broadcastOrder };
