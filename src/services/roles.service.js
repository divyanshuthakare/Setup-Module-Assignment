const model = require("../models/roles.model");

const createRole = async (data) => {
  // Create a role using provided payload
  return model.createRole(data);
};

const getRolesByTenant = async (tenantId) => {
  // Fetch all roles for a specific tenant
  return model.getRolesByTenant(tenantId);
};

const assignPermissions = async (roleId, permissionIds) => {
  // Assign multiple permissions to a role
  for (const pid of permissionIds) {
    await model.addPermissionToRole(roleId, pid);
  }
};

const getRolePermissions = async (roleId) => {
  // Get permissions linked to a role
  return model.getRolePermissions(roleId);
};

module.exports = {
  createRole,
  getRolesByTenant,
  assignPermissions,
  getRolePermissions
};
