const ModuleRuleService = require("../services/moduleRule.service");

exports.upsertInstituteRule = async (req, res, next) => {
  try {
    // Create or update institute-specific rule for a module
    const { moduleId } = req.params;
    const { institute_type, module_mode } = req.body;

    await ModuleRuleService.upsertRule(
      moduleId,
      institute_type,
      module_mode
    );

    res.status(200).json({
      success: true,
      message: "Institute rule saved"
    });
  } catch (err) {
    next(err);
  }
};
