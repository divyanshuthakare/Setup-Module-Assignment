// Import Express framework
const express = require("express");

// Create a new router instance
const router = express.Router();

// Import controller methods for Location & Regional Settings
const {
  saveLocationRegional,   // Create or update location & regional settings
  getLocationRegional,    // Fetch location & regional settings by tenant
  getTenantAddress,       // Fetch physical address details for a tenant
} = require("../controllers/locationRegional.controller");

/*
|--------------------------------------------------------------------------
| STEP-3: Location & Regional Settings Routes
|--------------------------------------------------------------------------
| These routes manage tenant-specific:
| - Location settings (country, state, city, timezone, language, etc.)
| - Regional preferences
| - Physical address information
*/

// Create or update location & regional settings for a tenant
router.post("/location-regional", saveLocationRegional);

// Get location & regional settings using tenantId
router.get("/location-regional/:tenantId", getLocationRegional);

// Get tenant physical address (used for map, latitude/longitude, etc.)
router.get("/location/address/:tenantId", getTenantAddress);

// Export router to be used in main app
module.exports = router;
