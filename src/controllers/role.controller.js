const RoleService = require("../services/role.service");

/* CREATE ROLE */
exports.createRole = async (req, res, next) => {
  try {
    // Create a new role under a tenant
    const { tenant_id, name } = req.body;

    const result = await RoleService.createRole(tenant_id, name);

    res.status(201).json({
      success: true,
      data: result
    });
  } catch (err) {
    next(err);
  }
};

/* GET ROLES BY TENANT */
exports.getRolesByTenant = async (req, res, next) => {
  try {
    // Validate tenant identifier
    const { tenantId } = req.query;

    if (!tenantId) {
      return res.status(400).json({
        success: false,
        message: "tenantId is required"
      });
    }

    const roles = await RoleService.getRolesByTenant(tenantId);

    res.json({
      success: true,
      data: roles
    });
  } catch (err) {
    next(err);
  }
};

/* UPDATE ROLE STATUS */
exports.updateRoleStatus = async (req, res, next) => {
  try {
    // Update role status (ACTIVE / INACTIVE)
    const { roleId } = req.params;
    const { status } = req.body;

    await RoleService.updateRoleStatus(roleId, status);

    res.json({
      success: true,
      message: "Role status updated"
    });
  } catch (err) {
    next(err);
  }
};
