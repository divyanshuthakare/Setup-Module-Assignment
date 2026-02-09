const TenantModuleModel = require("../models/tenantModule.model");

const fetchTenantModules = async (tenantId) => {
  // Fetch all modules mapped to a tenant
  const { rows } = await TenantModuleModel.getModulesByTenantId(tenantId);
  return rows;
};

const toggleTenantModule = async (tenantId, moduleId, isEnabled) => {
  // Enable or disable a module for a tenant
  await TenantModuleModel.upsertTenantModule(
    tenantId,
    moduleId,
    isEnabled
  );
};

module.exports = {
  fetchTenantModules,
  toggleTenantModule
};
