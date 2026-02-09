const LocationRegionalService = require("../services/locationRegional.service");

// SAVE / UPDATE STEP-3
async function saveLocationRegional(req, res, next) {
  try {
    // Save or update location and regional settings
    await LocationRegionalService.saveLocationRegionalService(req.body);

    res.status(200).json({
      success: true,
      message: "Location & regional settings saved successfully"
    });
  } catch (err) {
    next(err);
  }
}

// GET FULL STEP-3 DATA
async function getLocationRegional(req, res, next) {
  try {
    // Fetch complete location and regional settings for tenant
    const data = await LocationRegionalService.getLocationRegionalService(
      req.params.tenantId
    );

    if (!data) {
      return res.status(404).json({
        success: false,
        message: "Location & regional settings not found"
      });
    }

    res.json({ success: true, data });
  } catch (err) {
    next(err);
  }
}

// GET ONLY ADDRESS
async function getTenantAddress(req, res, next) {
  try {
    // Fetch only tenant address details
    const data = await LocationRegionalService.getTenantAddressService(
      req.params.tenantId
    );

    if (!data) {
      return res.status(404).json({
        success: false,
        message: "Address not found"
      });
    }

    res.json({ success: true, data });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  saveLocationRegional,
  getLocationRegional,
  getTenantAddress
};
