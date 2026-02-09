const db = require("../config/db");

exports.createSubscriptionId = async (data) => {
  // Create pricing entry for a subscription plan
  return db.query(
    `
    INSERT INTO subscription_ids
      (plan_id, billing_cycle, price_amount, currency, status)
    VALUES ($1,$2,$3,$4,$5)
    RETURNING *;
    `,
    [
      data.planId,
      data.billingCycle,
      data.priceAmount,
      data.currency || "INR",
      data.status || "ACTIVE",
    ]
  );
};

exports.getByPlanAndCycle = async (planId, billingCycle) => {
  // Fetch pricing by plan and billing cycle
  return db.query(
    `
    SELECT *
    FROM public.subscription_ids
    WHERE plan_id = $1
      AND billing_cycle = $2
    `,
    [planId, billingCycle]
  );
};

exports.getById = async (id) => {
  // Fetch subscription pricing by ID
  return db.query(
    `
    SELECT *
    FROM public.subscription_ids
    WHERE id = $1
    `,
    [id]
  );
};
