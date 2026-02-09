const express = require("express");
const router = express.Router();
const TosController = require("../controllers/tos.controller");

// Create a new Terms of Service
router.post("/create", TosController.createTos);

// Get all TOS entries
router.get("/", TosController.getAllTos);

// Get active TOS by institute type
router.get("/active/:instituteType", TosController.getActiveTos);

// Get TOS filtered by status
router.get("/status/:status", TosController.getTosByStatus);

// Accept TOS for a tenant
router.post("/accept", TosController.acceptTos);

// Check if required TOS are accepted by tenant
router.get(
  "/check/:tenantId/:instituteType",
  TosController.checkTosAccepted
);

module.exports = router;
