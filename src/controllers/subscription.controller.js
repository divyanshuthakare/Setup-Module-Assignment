const subscriptionService = require("../services/subscription.service");
const planModel = require("../models/subscriptionPlan.model");
const subscriptionIdModel = require("../models/subscriptionId.model");

/* -------------------- START TRIAL -------------------- */
exports.startTrial = async (req, res) => {
  try {
    // Start trial subscription for tenant
    const { tenantId, planId } = req.body;

    const result = await subscriptionService.startTrial({
      tenantId,
      planId,
      trialDays: 14,
    });

    res.status(201).json({
      success: true,
      data: result.rows[0],
    });
  } catch (err) {
    // Trial creation error
    res.status(400).json({
      success: false,
      message: err.message,
    });
  }
};

/* -------------------- CREATE PLAN -------------------- */
exports.createPlan = async (req, res) => {
  try {
    // Create a new subscription plan
    const result = await planModel.createPlan(req.body);

    res.status(201).json({
      success: true,
      data: result.rows[0],
    });
  } catch (err) {
    // Plan creation error
    res.status(400).json({
      success: false,
      message: err.message,
    });
  }
};

/* -------------------- CREATE PRICING -------------------- */
exports.createSubscriptionId = async (req, res) => {
  try {
    // Create pricing entry for a plan
    const result = await subscriptionIdModel.createSubscriptionId(req.body);

    res.status(201).json({
      success: true,
      data: result.rows[0],
    });
  } catch (err) {
    // Pricing creation error
    res.status(400).json({
      success: false,
      message: err.message,
    });
  }
};

/* -------------------- ACTIVATE SUBSCRIPTION -------------------- */
exports.activateSubscription = async (req, res) => {
  try {
    // Activate subscription with optional coupon
    const { tenantId, subscriptionId, couponCode } = req.body;

    const result = await subscriptionService.activateSubscription({
      tenantId,
      subscriptionId,
      couponCode,
    });

    res.status(200).json({
      success: true,
      message: "Subscription activated successfully",
      data: result.rows[0],
    });
  } catch (err) {
    // Activation failure
    res.status(400).json({
      success: false,
      message: err.message,
    });
  }
};




exports.getSubscriptionPlans = async (req, res) => {
  try {
    const result = await planModel.getActivePlans();

    res.json({
      success: true,
      data: result.rows
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message
    });
  }
};
