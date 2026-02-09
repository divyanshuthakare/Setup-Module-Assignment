const RolePermissionService = require("../services/rolePermission.service");

exports.assignPermission = async (req, res, next) => {
  try {
    // Assign a single permission to the given role
    const { roleId } = req.params;
    const { permissionId } = req.body;

    await RolePermissionService.assignPermission(roleId, permissionId);

    res.status(200).json({
      success: true,
      message: "Permission assigned to role"
    });
  } catch (err) {
    next(err);
  }
};

exports.getRolePermissions = async (req, res, next) => {
  try {
    const { roleId } = req.params;

    const data = await RolePermissionService.getRolePermissions(roleId);

    res.json({
      success: true,
      data
    });
  } catch (err) {
    next(err);
  }
};
