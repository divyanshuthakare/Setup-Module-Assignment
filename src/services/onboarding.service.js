const pool = require("../config/db");
const model = require("../models/onboarding.model");
const bcrypt = require("bcryptjs");

const createSchool = async (data) => {
  // Get a DB client for transactional operations
  const client = await pool.connect();

  try {
    // Start onboarding transaction
    await client.query("BEGIN");

    // Create tenant (school)
    const tenant = await model.insertTenant(client, data);

    // Hash super admin password before storing
    const passwordHash = await bcrypt.hash(data.superAdmin.password, 10);

    // Create super admin user linked to tenant
    const user = await model.insertSuperAdmin(
      client,
      tenant.id,
      data.superAdmin,
      passwordHash
    );

    // Apply initial theme configuration
    await model.insertTheme(client, tenant.id, data.theme);

    // Assign supported languages to tenant
    await model.insertLanguages(client, tenant.id, data.languages);

    // Commit only after all steps succeed
    await client.query("COMMIT");

    return {
      tenantId: tenant.id,
      adminId: user.id,
      message: "Onboarding completed"
    };
  } catch (e) {
    // Rollback on any failure during onboarding
    await client.query("ROLLBACK");
    throw e;
  } finally {
    // Release DB client back to pool
    client.release();
  }
};

const getSchool = async (tenantId) => {
  // Fetch complete tenant onboarding data
  const client = await pool.connect();
  try {
    return await model.getTenantFullData(client, tenantId);
  } finally {
    // Ensure client is always released
    client.release();
  }
};

module.exports = {
  createSchool,
  getSchool
};
