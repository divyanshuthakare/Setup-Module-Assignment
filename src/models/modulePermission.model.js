const db = require("../config/db");

const addPermission = (moduleId, key, title, description) => {
  // Add a permission under a specific module
  return db.query(
    `
    INSERT INTO module_permissions (
      module_id,
      permission_key,
      title,
      description
    )
    VALUES ($1, $2, $3, $4)
    RETURNING *;
    `,
    [moduleId, key, title, description]
  );
};

const getPermissions = (moduleId) => {
  // Fetch all permissions defined for a module
  return db.query(
    `
    SELECT
      id,
      permission_key,
      title,
      description
    FROM module_permissions
    WHERE module_id = $1
    ORDER BY permission_key;
    `,
    [moduleId]
  );
};

module.exports = {
  addPermission,
  getPermissions
};
