const planModel = require("../models/subscriptionPlan.model");
const subIdModel = require("../models/subscriptionId.model");
const couponModel = require("../models/coupon.model");
const tenantSubModel = require("../models/tenantSubscription.model");

/* -------------------- TRIAL -------------------- */
exports.startTrial = async ({ tenantId, planId, trialDays }) => {
  // Calculate trial end date based on provided days
  const trialEndsAt = new Date();
  trialEndsAt.setDate(trialEndsAt.getDate() + trialDays);

  // Create trial subscription entry
  return tenantSubModel.createTrialSubscription({
    tenantId,
    planId,
    trialEndsAt,
  });
};

/* -------------------- COUPON -------------------- */
exports.validateCoupon = async (code) => {
  // Check coupon validity and expiry
  const { rows } = await couponModel.getValidCoupon(code);
  if (!rows.length) throw new Error("Invalid or expired coupon");

  return rows[0];
};

/* -------------------- ACTIVATE SUBSCRIPTION -------------------- */
exports.activateSubscription = async ({
  tenantId,
  subscriptionId,
  couponCode,
}) => {
  /* 1️⃣ Validate subscription pricing */
  const { rows: pricingRows } = await subIdModel.getById(subscriptionId);
  if (!pricingRows.length) {
    throw new Error("Invalid subscription pricing");
  }

  const pricing = pricingRows[0];
  let finalAmount = Number(pricing.price_amount);

  /* 2️⃣ Apply coupon if provided */
  if (couponCode) {
    const coupon = await exports.validateCoupon(couponCode);

    // Percentage or flat discount handling
    if (coupon.discount_type === "PERCENT") {
      finalAmount -= (finalAmount * coupon.discount_value) / 100;
    } else {
      finalAmount -= coupon.discount_value;
    }

    // Enforce max discount limit if defined
    if (
      coupon.max_discount_amount &&
      finalAmount <
        Number(pricing.price_amount) - coupon.max_discount_amount
    ) {
      finalAmount =
        Number(pricing.price_amount) - coupon.max_discount_amount;
    }
  }

  /* 3️⃣ Check existing tenant subscription */
  const { rows: existingSubs } =
    await tenantSubModel.getTenantSubscription(tenantId);

  /* 4️⃣ Update existing or create new ACTIVE subscription */
  if (existingSubs.length) {
    return tenantSubModel.updateToActive({
      tenantId,
      subscriptionId,
      amount: finalAmount,
    });
  }

  // First-time subscription activation
  return tenantSubModel.createActiveSubscription({
    tenantId,
    planId: pricing.plan_id,
    subscriptionId,
    amount: finalAmount,
  });
};
