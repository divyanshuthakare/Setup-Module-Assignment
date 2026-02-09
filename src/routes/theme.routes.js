const express = require("express");
const router = express.Router();
const ThemeController = require("../controllers/theme.controller");

// Get theme configuration for a tenant
router.get("/:tenantId", ThemeController.getTheme);

// Create or update theme for a tenant
router.post("/:tenantId", ThemeController.saveTheme);

module.exports = router;
