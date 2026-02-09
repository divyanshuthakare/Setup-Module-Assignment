const ModulePermissionModel = require("../models/modulePermission.model");

const addPermission = (moduleId, key, title, description) => {
  // Create a new permission entry for the given module
  return ModulePermissionModel.addPermission(
    moduleId,
    key,
    title,
    description
  );
};

const getPermissions = (moduleId) => {
  // Fetch all permissions linked to a module
  return ModulePermissionModel.getPermissions(moduleId);
};

module.exports = {
  addPermission,
  getPermissions
};
