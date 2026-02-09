const ModuleRuleModel = require("../models/moduleRule.model");

const upsertRule = (moduleId, instituteType, moduleMode) => {
  // Insert or update rule based on module + institute type
  return ModuleRuleModel.upsertRule(
    moduleId,
    instituteType,
    moduleMode
  );
};

module.exports = {
  upsertRule
};
