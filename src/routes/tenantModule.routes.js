const express = require("express");
const router = express.Router();
const controller = require("../controllers/tenantModule.controller");

// Get all modules assigned to a tenant
router.get("/:tenantId/modules", controller.getTenantModules);

// Enable or disable a module for a tenant
router.post("/:tenantId/modules", controller.updateTenantModule);

module.exports = router;
