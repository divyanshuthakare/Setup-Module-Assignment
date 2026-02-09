const RolePermissionModel = require("../models/rolePermission.model");

const assignPermission = (roleId, permissionId) => {
  return RolePermissionModel.addPermissionToRole(roleId, permissionId);
};

const getRolePermissions = (roleId) => {
  return RolePermissionModel.getRolePermissions(roleId);
};

module.exports = {
  assignPermission,
  getRolePermissions
};
