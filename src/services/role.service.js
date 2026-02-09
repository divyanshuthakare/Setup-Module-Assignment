const RoleModel = require("../models/roles.model");

const createRole = (tenantId, name) => {
  // Create a new role under a tenant
  return RoleModel.createRole(tenantId, name);
};

const getRolesByTenant = (tenantId) => {
  // Fetch all roles belonging to a tenant
  return RoleModel.getRolesByTenant(tenantId);
};

const updateRoleStatus = (roleId, status) => {
  // Update role status (ACTIVE / INACTIVE)
  return RoleModel.updateRoleStatus(roleId, status);
};

module.exports = {
  createRole,
  getRolesByTenant,
  updateRoleStatus
};
