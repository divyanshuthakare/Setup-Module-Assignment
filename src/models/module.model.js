const db = require("../config/db");

const createModule = ({ module_code, module_name, category, description }) => {
  // Create a new module entry
  return db.query(
    `
    INSERT INTO modules (module_code, module_name, category, description)
    VALUES ($1,$2,$3,$4)
    RETURNING *;
    `,
    [module_code, module_name, category, description]
  );
};

const getAllModules = () => {
  // Fetch all active modules
  return db.query(
    `
    SELECT
      id,
      module_code,
      module_name,
      category,
      description,
      status
    FROM modules
    WHERE status = 'ACTIVE'
    ORDER BY category, module_name;
    `
  );
};

module.exports = {
  createModule,
  getAllModules
};
