const db = require("../config/db");

const addPermissionToRole = (roleId, permissionId) => {
  // Assign a permission to a role (no-op if already exists)
  return db.query(
    `
    INSERT INTO role_permissions (role_id, permission_id)
    VALUES ($1, $2)
    ON CONFLICT DO NOTHING;
    `,
    [roleId, permissionId]
  );
};

const getRolePermissions = async (roleId) => {
  // Fetch all permissions mapped to a role
  const query = `
    SELECT
      mp.id,
      mp.permission_key,
      mp.title
    FROM role_permissions rp
    JOIN module_permissions mp
      ON mp.id = rp.permission_id
    WHERE rp.role_id = $1;
  `;
  const { rows } = await db.query(query, [roleId]);
  return rows;
};

module.exports = {
  addPermissionToRole,
  getRolePermissions
};
