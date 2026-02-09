const service = require("../services/permission.service");

// POST /api/modules/:moduleId/permissions
const createPermission = async (req, res) => {
  try {
    // Create a permission under the given module
    const { moduleId } = req.params;
    const permission = await service.addPermission(moduleId, req.body);

    res.status(201).json({
      success: true,
      data: permission,
    });
  } catch (err) {
    // Validation or insert error
    res.status(400).json({
      success: false,
      error: err.message,
    });
  }
};

// GET /api/modules/:moduleId/permissions
const getPermissions = async (req, res) => {
  try {
    // Fetch permissions for the given module
    const { moduleId } = req.params;
    const data = await service.listPermissions(moduleId);

    res.json({
      success: true,
      data,
    });
  } catch (err) {
    res.status(400).json({
      success: false,
      error: err.message,
    });
  }
};

module.exports = {
  createPermission,
  getPermissions,
};
