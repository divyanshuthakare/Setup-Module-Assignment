const db = require("../config/db");

/* -------------------- TRIAL -------------------- */
exports.createTrialSubscription = async ({
  tenantId,
  planId,
  trialEndsAt,
}) => {
  // Create a trial subscription for tenant
  return db.query(
    `
    INSERT INTO tenant_subscriptions
      (tenant_id, plan_id, status, trial_started_at, trial_ends_at)
    VALUES ($1,$2,'TRIAL',NOW(),$3)
    RETURNING *;
    `,
    [tenantId, planId, trialEndsAt]
  );
};

/* -------------------- GET TENANT SUB -------------------- */
exports.getTenantSubscription = async (tenantId) => {
  // Fetch subscription details for a tenant
  return db.query(
    `SELECT * FROM tenant_subscriptions WHERE tenant_id = $1`,
    [tenantId]
  );
};

/* -------------------- CREATE ACTIVE -------------------- */
exports.createActiveSubscription = async ({
  tenantId,
  planId,
  subscriptionId,
  amount,
}) => {
  // Create an active subscription record
  return db.query(
    `
    INSERT INTO tenant_subscriptions
      (tenant_id, plan_id, subscription_id, status, amount_paid, started_at)
    VALUES ($1,$2,$3,'ACTIVE',$4,NOW())
    RETURNING *;
    `,
    [tenantId, planId, subscriptionId, amount]
  );
};

/* -------------------- UPDATE TO ACTIVE -------------------- */
exports.updateToActive = async ({
  tenantId,
  subscriptionId,
  amount,
}) => {
  // Update existing subscription to ACTIVE state
  return db.query(
    `
    UPDATE tenant_subscriptions
    SET status = 'ACTIVE',
        subscription_id = $2,
        amount_paid = $3,
        started_at = NOW()
    WHERE tenant_id = $1
    RETURNING *;
    `,
    [tenantId, subscriptionId, amount]
  );
};
