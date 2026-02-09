const db = require("../config/db");

/* ---------------- CREATE ROLE ---------------- */
const createRole = async (tenantId, name) => {
  // Create a role for a tenant (ignore duplicates)
  const query = `
    INSERT INTO roles (tenant_id, name)
    VALUES ($1, $2)
    ON CONFLICT (tenant_id, name) DO NOTHING
    RETURNING *;
  `;
  const { rows } = await db.query(query, [tenantId, name]);
  return rows[0];
};

/* ---------------- GET ROLES BY TENANT ---------------- */
const getRolesByTenant = async (tenantId) => {
  // Fetch active roles for a tenant
  const query = `
    SELECT id, name, status
    FROM roles
    WHERE tenant_id = $1
      AND status = 'ACTIVE'
    ORDER BY name;
  `;
  const { rows } = await db.query(query, [tenantId]);
  return rows;
};

/* ---------------- UPDATE ROLE STATUS ---------------- */
const updateRoleStatus = async (roleId, status) => {
  // Update role status (ACTIVE / INACTIVE)
  return db.query(
    `
    UPDATE roles
    SET status = $2
    WHERE id = $1;
    `,
    [roleId, status]
  );
};

/* ---------------- ASSIGN PERMISSION ---------------- */
const addPermissionToRole = async (roleId, permissionId) => {
  // Link permission to role (idempotent)
  return db.query(
    `
    INSERT INTO role_permissions (role_id, permission_id)
    VALUES ($1, $2)
    ON CONFLICT DO NOTHING;
    `,
    [roleId, permissionId]
  );
};

/* ---------------- GET ROLE PERMISSIONS ---------------- */
const getRolePermissions = async (roleId) => {
  // Fetch permissions assigned to a role
  const query = `
    SELECT
      mp.id,
      mp.permission_key,
      mp.title
    FROM role_permissions rp
    JOIN module_permissions mp
      ON mp.id = rp.permission_id
    WHERE rp.role_id = $1
    ORDER BY mp.permission_key;
  `;
  const { rows } = await db.query(query, [roleId]);
  return rows;
};

module.exports = {
  createRole,
  getRolesByTenant,
  updateRoleStatus,
  addPermissionToRole,
  getRolePermissions
};
