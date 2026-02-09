const db = require("../config/db");

const getModulesByTenantId = async (tenantId) => {
  // Fetch modules available to a tenant with effective enable/disable state
  const query = `
    SELECT
      m.id AS module_id,
      m.module_code,
      m.module_name,
      m.category,
      mir.module_mode,

      -- Resolve final enabled state based on module rule
      CASE
        WHEN mir.module_mode = 'LOCK_ENABLED' THEN TRUE
        WHEN mir.module_mode = 'LOCK_DISABLED' THEN FALSE
        ELSE COALESCE(tm.is_enabled, FALSE)
      END AS is_enabled,

      -- Decide if tenant is allowed to toggle this module
      CASE
        WHEN mir.module_mode = 'CAN_ENABLE' THEN TRUE
        ELSE FALSE
      END AS can_toggle

    FROM tenants t
    JOIN module_institute_rules mir
      ON mir.institute_type = t.institute_type
    JOIN modules m
      ON m.id = mir.module_id
     AND m.status = 'ACTIVE'
    LEFT JOIN tenant_modules tm
      ON tm.tenant_id = t.id
     AND tm.module_id = m.id
    WHERE t.id = $1
    ORDER BY m.category, m.module_name;
  `;

  return db.query(query, [tenantId]);
};

const upsertTenantModule = async (
  tenantId,
  moduleId,
  isEnabled
) => {
  // Insert or update tenant-specific module toggle
  const query = `
    INSERT INTO tenant_modules (tenant_id, module_id, is_enabled, source)
    VALUES ($1, $2, $3, 'TENANT')
    ON CONFLICT (tenant_id, module_id)
    DO UPDATE SET
      is_enabled = EXCLUDED.is_enabled,
      source = 'TENANT',
      enabled_at = NOW();
  `;

  return db.query(query, [tenantId, moduleId, isEnabled]);
};

module.exports = {
  getModulesByTenantId,
  upsertTenantModule
};
