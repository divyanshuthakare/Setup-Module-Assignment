// src/models/tos.model.js

async function getAllTos(client) {
  // Fetch all TOS records ordered by latest first
  const { rows } = await client.query(
    `SELECT * FROM terms_of_service ORDER BY created_at DESC`
  );
  return rows;
}

async function getActiveTosByInstitute(client, instituteType) {
  // Get active and currently effective TOS for an institute type
  const { rows } = await client.query(
    `
    SELECT t.*
    FROM terms_of_service t
    JOIN tos_institute_type_map m ON m.tos_id = t.id
    WHERE m.institute_type = $1
      AND t.status = 'ACTIVE'
      AND CURRENT_DATE BETWEEN t.effective_from AND t.expiry_date
    ORDER BY t.effective_from DESC
    `,
    [instituteType]
  );
  return rows;
}

async function getTosByStatus(client, status) {
  // Fetch TOS filtered by status
  const { rows } = await client.query(
    `SELECT * FROM terms_of_service WHERE status = $1`,
    [status]
  );
  return rows;
}

async function createTos(client, data) {
  // Insert a new TOS record
  const { rows } = await client.query(
    `
    INSERT INTO terms_of_service (
      tos_name, tos_type, version,
      tenant_id, tenant_name,
      content, effective_from, expiry_date, status
    )
    VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9)
    RETURNING *
    `,
    [
      data.tos_name,
      data.tos_type,
      data.version,
      data.tenant_id,
      data.tenant_name,
      data.content,
      data.effective_from,
      data.expiry_date,
      data.status
    ]
  );
  return rows[0];
}

async function mapInstituteType(client, tosId, instituteType) {
  // Map TOS to an institute type (ignore duplicates)
  await client.query(
    `
    INSERT INTO tos_institute_type_map (tos_id, institute_type)
    VALUES ($1,$2)
    ON CONFLICT DO NOTHING
    `,
    [tosId, instituteType]
  );
}

async function acceptTos(client, data) {
  // Record TOS acceptance by tenant (idempotent)
  await client.query(
    `
    INSERT INTO tenant_tos_acceptance (
      tenant_id, tos_id, accepted_by, ip_address, user_agent
    )
    VALUES ($1,$2,$3,$4,$5)
    ON CONFLICT (tenant_id, tos_id) DO NOTHING
    `,
    [
      data.tenant_id,
      data.tos_id,
      data.accepted_by,
      data.ip_address,
      data.user_agent
    ]
  );
}

async function insertTosAudit(client, data) {
  // Insert audit log for TOS actions
  await client.query(
    `
    INSERT INTO tos_acceptance_audit (
      tenant_id, tos_id, action, performed_by, meta
    )
    VALUES ($1,$2,$3,$4,$5)
    `,
    [
      data.tenant_id,
      data.tos_id,
      data.action,
      data.performed_by,
      data.meta || null
    ]
  );
}

async function hasAcceptedRequiredTos(client, tenantId, instituteType) {
  // Check if tenant has accepted the latest required active TOS
  const { rows } = await client.query(
    `
    SELECT a.id AS acceptance_id
    FROM terms_of_service t
    JOIN tos_institute_type_map m ON m.tos_id = t.id
    LEFT JOIN tenant_tos_acceptance a
      ON a.tos_id = t.id
     AND a.tenant_id = $1
    WHERE m.institute_type = $2
      AND t.status = 'ACTIVE'
      AND CURRENT_DATE BETWEEN t.effective_from AND t.expiry_date
    ORDER BY t.effective_from DESC
    LIMIT 1
    `,
    [tenantId, instituteType]
  );

  return rows.length > 0 && rows[0].acceptance_id !== null;
}

async function isValidActiveTos(client, tosId, instituteType) {
  // Validate that a TOS is active, effective, and mapped to institute type
  const { rows } = await client.query(
    `
    SELECT 1
    FROM terms_of_service t
    JOIN tos_institute_type_map m ON m.tos_id = t.id
    WHERE t.id = $1
      AND t.status = 'ACTIVE'
      AND CURRENT_DATE BETWEEN t.effective_from AND t.expiry_date
      AND m.institute_type = $2
    `,
    [tosId, instituteType]
  );

  return rows.length > 0;
}

module.exports = {
  getAllTos,
  getActiveTosByInstitute,
  getTosByStatus,
  createTos,
  mapInstituteType,
  acceptTos,
  insertTosAudit,
  hasAcceptedRequiredTos,
  isValidActiveTos
};
