const express = require("express");
const router = express.Router();

const {
  createOnboarding,
  getOnboarding
} = require("../controllers/onboarding.controller");

// STEP-1 / STEP-2: Tenant onboarding routes
router.post("/school", createOnboarding);
router.get("/school/:tenantId", getOnboarding);

module.exports = router;
