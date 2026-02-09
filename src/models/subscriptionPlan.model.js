const db = require("../config/db");

exports.createPlan = async (data) => {
  // Create a new subscription plan
  const query = `
    INSERT INTO subscription_plans
      (plan_code, plan_name, description, base_storage_gb, base_user_limit, status)
    VALUES ($1,$2,$3,$4,$5,$6)
    RETURNING *;
  `;

  const values = [
    data.planCode,
    data.planName,
    data.description,
    data.baseStorageGb,
    data.baseUserLimit,
    data.status || "ACTIVE",
  ];

  return db.query(query, values);
};


exports.getAllPlans = async () => {
  return db.query(`
    SELECT
      id,
      plan_code,
      plan_name,
      description,
      base_storage_gb,
      base_user_limit,
      status,
      created_at,
      updated_at
    FROM subscription_plans
    ORDER BY created_at ASC
  `);
};


exports.getActivePlans = async () => {
  // Fetch only active subscription plans
  return db.query(
    `SELECT * FROM subscription_plans WHERE status = 'ACTIVE'`
  );
};
