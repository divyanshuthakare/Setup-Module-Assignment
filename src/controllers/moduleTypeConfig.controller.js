const ModuleTypeConfigService =
  require("../services/moduleTypeConfig.service");

exports.createTypeConfig = async (req, res, next) => {
  try {
    // Create or update module type configuration
    const result =
      await ModuleTypeConfigService.createTypeConfigService(req.body);

    res.status(201).json({
      success: true,
      data: result.rows[0],
    });
  } catch (err) {
    next(err);
  }
};
