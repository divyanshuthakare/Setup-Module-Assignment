const model = require("../models/permission.model");

const addPermission = async (moduleId, payload) => {
  // Create permission linked to a specific module
  return model.createPermission({
    module_id: moduleId,
    permission_key: payload.permission_key,
    title: payload.title,
    description: payload.description,
  });
};

const listPermissions = async (moduleId) => {
  // Fetch all permissions for the given module
  return model.getPermissionsByModule(moduleId);
};

module.exports = {
  addPermission,
  listPermissions,
};
