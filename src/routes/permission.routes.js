const express = require("express");
const router = express.Router({ mergeParams: true });
const controller = require("../controllers/permission.controller");

// Create a new permission
router.post("/", controller.createPermission);

// Get all permissions
router.get("/", controller.getPermissions);

module.exports = router;
