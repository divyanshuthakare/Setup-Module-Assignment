const express = require("express");
const router = express.Router();

const controller = require("../controllers/subscription.controller");

// CREATE subscription plan (ADMIN)
router.post("/plan", controller.createPlan);

// 👉 GET subscription plans (MISSING PART)
router.get("/plans", controller.getSubscriptionPlans);

// CREATE subscription pricing / ID
router.post("/id", controller.createSubscriptionId);

// START trial for a tenant
router.post("/trial/start", controller.startTrial);

// ACTIVATE subscription (purchase)
router.post("/activate", controller.activateSubscription);

module.exports = router;
