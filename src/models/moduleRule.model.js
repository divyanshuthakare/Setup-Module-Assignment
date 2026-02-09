const db = require("../config/db");

const upsertRule = (moduleId, instituteType, moduleMode) => {
  // Insert or update module rule for an institute type
  return db.query(
    `
    INSERT INTO module_institute_rules (
      module_id,
      institute_type,
      module_mode
    )
    VALUES ($1, $2, $3)
    ON CONFLICT (module_id, institute_type)
    DO UPDATE SET
      module_mode = EXCLUDED.module_mode;
    `,
    [moduleId, instituteType, moduleMode]
  );
};

module.exports = {
  upsertRule
};
