const service = require("../services/roles.service");

// POST /api/roles
const createRole = async (req, res) => {
  try {
    // Create a new role
    const role = await service.createRole(req.body);

    res.status(201).json({ success: true, data: role });
  } catch (err) {
    // Validation or insert error
    res.status(400).json({ success: false, error: err.message });
  }
};

// GET /api/roles?tenantId=UUID
const getRolesByTenant = async (req, res) => {
  try {
    // Fetch roles for a specific tenant
    const { tenantId } = req.query;
    const roles = await service.getRolesByTenant(tenantId);

    res.json({ success: true, data: roles });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
};

// POST /api/roles/:roleId/permissions
const assignPermissionsToRole = async (req, res) => {
  try {
    // Assign multiple permissions to a role
    const { roleId } = req.params;
    const { permission_ids } = req.body;

    await service.assignPermissions(roleId, permission_ids);

    res.json({ success: true, message: "Permissions assigned" });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
};

// GET /api/roles/:roleId/permissions
const getRolePermissions = async (req, res) => {
  try {
    // Fetch permissions linked to a role
    const { roleId } = req.params;
    const data = await service.getRolePermissions(roleId);

    res.json({ success: true, data });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
};

module.exports = {
  createRole,
  getRolesByTenant,
  assignPermissionsToRole,
  getRolePermissions
};
