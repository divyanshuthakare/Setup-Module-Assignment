// src/services/tos.service.js
const pool = require("../config/db");
const TosModel = require("../models/tos.model");

/**
 * GET ALL TOS
 */
async function getAllTosService() {
  // Fetch all TOS records (admin usage)
  const client = await pool.connect();
  try {
    return await TosModel.getAllTos(client);
  } finally {
    client.release();
  }
}

/**
 * GET ACTIVE TOS BY INSTITUTE TYPE
 */
async function getActiveTosService(instituteType) {
  // Fetch active TOS mapped to a specific institute type
  const client = await pool.connect();
  try {
    return await TosModel.getActiveTosByInstitute(client, instituteType);
  } finally {
    client.release();
  }
}

/**
 * GET TOS BY STATUS
 */
async function getTosByStatusService(status) {
  // Fetch TOS filtered by status (ACTIVE / INACTIVE / DRAFT)
  const client = await pool.connect();
  try {
    return await TosModel.getTosByStatus(client, status);
  } finally {
    client.release();
  }
}

/**
 * CREATE TOS
 */
async function createTosService(payload) {
  // Create TOS and map institute types in a single transaction
  const client = await pool.connect();
  try {
    await client.query("BEGIN");

    const tos = await TosModel.createTos(client, payload);

    // Map allowed institute types
    if (Array.isArray(payload.institute_types)) {
      for (const type of payload.institute_types) {
        await TosModel.mapInstituteType(client, tos.id, type);
      }
    }

    await client.query("COMMIT");
    return tos;
  } catch (err) {
    await client.query("ROLLBACK");
    throw err;
  } finally {
    client.release();
  }
}

/**
 * ACCEPT TOS + AUDIT
 */
async function acceptTosService(data) {
  // Accept TOS and record audit trail
  const client = await pool.connect();

  try {
    await client.query("BEGIN");

    // Fetch tenant institute type
    const { rows: tenantRows } = await client.query(
      `SELECT institute_type FROM tenants WHERE id = $1`,
      [data.tenant_id],
    );

    if (!tenantRows.length) {
      throw new Error("Tenant not found");
    }

    const instituteType = tenantRows[0].institute_type;

    // Validate TOS against tenant institute type
    const isValid = await TosModel.isValidActiveTos(
      client,
      data.tos_id,
      instituteType,
    );

    if (!isValid) {
      throw new Error("Invalid or inactive TOS");
    }

    // Mark TOS as accepted
    await TosModel.acceptTos(client, data);

    // Insert audit log entry
    await TosModel.insertTosAudit(client, {
      tenant_id: data.tenant_id,
      tos_id: data.tos_id,
      action: "ACCEPTED",
      performed_by: data.accepted_by,
      meta: {
        ip: data.ip_address,
        agent: data.user_agent,
      },
    });

    await client.query("COMMIT");
    return true;
  } catch (err) {
    await client.query("ROLLBACK");
    throw err;
  } finally {
    client.release();
  }
}

/**
 * CHECK IF REQUIRED TOS ACCEPTED
 */
async function checkTosAcceptedService(tenantId, instituteType) {
  // Verify whether tenant has accepted all required TOS
  const client = await pool.connect();
  try {
    return await TosModel.hasAcceptedRequiredTos(
      client,
      tenantId,
      instituteType,
    );
  } finally {
    client.release();
  }
}

module.exports = {
  getAllTosService,
  getActiveTosService,
  getTosByStatusService,
  createTosService,
  acceptTosService,
  checkTosAcceptedService,
};
