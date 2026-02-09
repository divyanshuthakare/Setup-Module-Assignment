const pool = require("../config/db");
const LocationRegionalModel = require("../models/locationRegional.model");

async function saveLocationRegionalService(payload) {
  // Get a dedicated DB client for transaction
  const client = await pool.connect();

  try {
    // Start transaction
    await client.query("BEGIN");

    // Insert or update tenant address details
    await LocationRegionalModel.upsertTenantAddress(
      client,
      payload.tenant_id,
      payload.address
    );

    // Insert or update regional settings
    await LocationRegionalModel.upsertRegionalSettings(
      client,
      payload.tenant_id,
      payload.regional
    );

    // Commit only if both operations succeed
    await client.query("COMMIT");
    return true;
  } catch (err) {
    // Rollback on any failure to keep data consistent
    await client.query("ROLLBACK");
    throw err;
  } finally {
    // Release client back to pool
    client.release();
  }
}

async function getLocationRegionalService(tenantId) {
  // Fetch combined location + regional data
  const client = await pool.connect();
  try {
    return await LocationRegionalModel.getLocationRegionalByTenant(
      client,
      tenantId
    );
  } finally {
    // Always release client
    client.release();
  }
}

async function getTenantAddressService(tenantId) {
  // Fetch only tenant address data
  const client = await pool.connect();
  try {
    return await LocationRegionalModel.getTenantAddress(client, tenantId);
  } finally {
    // Release client after query
    client.release();
  }
}

module.exports = {
  saveLocationRegionalService,
  getLocationRegionalService,
  getTenantAddressService
};
