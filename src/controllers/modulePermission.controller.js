const ModulePermissionService = require("../services/modulePermission.service");

exports.addPermission = async (req, res, next) => {
  try {
    // Add a permission under the specified module
    const { moduleId } = req.params;
    const { permission_key, title, description } = req.body;

    const result = await ModulePermissionService.addPermission(
      moduleId,
      permission_key,
      title,
      description
    );

    res.status(201).json({
      success: true,
      data: result.rows[0]
    });
  } catch (err) {
    next(err);
  }
};

exports.getPermissions = async (req, res, next) => {
  try {
    // Fetch all permissions for a module
    const { moduleId } = req.params;
    const result = await ModulePermissionService.getPermissions(moduleId);

    res.json({
      success: true,
      data: result.rows
    });
  } catch (err) {
    next(err);
  }
};
