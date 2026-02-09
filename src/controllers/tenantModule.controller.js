const TenantModuleService = require("../services/tenantModule.service");

const getTenantModules = async (req, res, next) => {
  try {
    // Fetch all modules mapped to the tenant
    const { tenantId } = req.params;
    const data = await TenantModuleService.fetchTenantModules(tenantId);

    res.json({ success: true, data });
  } catch (err) {
    next(err);
  }
};

const updateTenantModule = async (req, res, next) => {
  try {
    // Enable or disable a module for the tenant
    const { tenantId } = req.params;
    const { moduleId, isEnabled } = req.body;

    await TenantModuleService.toggleTenantModule(
      tenantId,
      moduleId,
      isEnabled
    );

    res.json({ success: true, message: "Module updated" });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  getTenantModules,
  updateTenantModule
};
