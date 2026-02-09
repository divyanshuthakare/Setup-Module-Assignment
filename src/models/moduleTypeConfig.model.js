const db = require("../config/db");

const createTypeConfig = ({ moduleCode, instituteType, mode }) => {
  // Insert or update module config for an institute type
  return db.query(
    `
    INSERT INTO module_institute_type_config
      (module_code, institute_type, mode)
    VALUES ($1,$2,$3)
    ON CONFLICT (module_code, institute_type)
    DO UPDATE SET mode = EXCLUDED.mode
    RETURNING *;
    `,
    [moduleCode, instituteType, mode]
  );
};

module.exports = { createTypeConfig };
