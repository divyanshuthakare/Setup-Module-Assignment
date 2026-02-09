const ModuleModel = require("../models/module.model");

const createModuleService = (payload) => {
  // Create a new module using model layer
  return ModuleModel.createModule(payload);
};

const getAllModulesService = () => {
  // Fetch all modules from master table
  return ModuleModel.getAllModules();
};

module.exports = {
  createModuleService,
  getAllModulesService,
};
