const ModuleService = require("../services/module.service");

exports.createModule = async (req, res, next) => {
  try {
    // Create a new module entry
    const result = await ModuleService.createModuleService(req.body);

    res.status(201).json({
      success: true,
      data: result.rows[0]
    });
  } catch (err) {
    next(err);
  }
};

exports.getModules = async (req, res, next) => {
  try {
    // Fetch all active modules
    const result = await ModuleService.getAllModulesService();

    res.json({
      success: true,
      data: result.rows
    });
  } catch (err) {
    next(err);
  }
};
