const pool = require("../config/db");

// CREATE permission
const createPermission = async (data) => {
  // Insert a new permission under a module
  const query = `
    INSERT INTO module_permissions
      (module_id, permission_key, title, description)
    VALUES ($1,$2,$3,$4)
    RETURNING *;
  `;

  const { rows } = await pool.query(query, [
    data.module_id,
    data.permission_key,
    data.title,
    data.description,
  ]);

  return rows[0];
};

// GET permissions by module
const getPermissionsByModule = async (moduleId) => {
  // Fetch all permissions defined for a module
  const query = `
    SELECT
      permission_id,
      permission_key,
      title,
      description
    FROM module_permissions
    WHERE module_id = $1
    ORDER BY permission_key;
  `;

  const { rows } = await pool.query(query, [moduleId]);
  return rows;
};

module.exports = {
  createPermission,
  getPermissionsByModule,
};
