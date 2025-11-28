const HttpError = require('../models/http-error');

async function getCoordsForAddress(address) {
  if (!address || !address.trim()) {
    throw new HttpError('Address is required for geocoding.', 422);
  }

  // Return dummy coordinates for testing
  return { lat: 40.7484, lng: -73.9857 }; // New York coordinates
}

module.exports = getCoordsForAddress;