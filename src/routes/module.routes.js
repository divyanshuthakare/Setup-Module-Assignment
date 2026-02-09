const router = require("express").Router();
const controller = require("../controllers/module.controller");
const typeConfigController = require("../controllers/moduleTypeConfig.controller");
const moduleRuleController = require("../controllers/moduleRule.controller");
const modulePermissionController = require("../controllers/modulePermission.controller");
const moduleAnalyticsController = require("../controllers/moduleAnalytics.controller");

// Module master APIs
router.post("/", controller.createModule);
router.get("/", controller.getModules);

// Create module type configuration
router.post(
  "/type-config",
  typeConfigController.createTypeConfig
);

// Add or update institute-specific module rules
router.post(
  "/:moduleId/institute-rules",
  moduleRuleController.upsertInstituteRule
);

// Add permissions under a module
router.post(
  "/:moduleId/permissions",
  modulePermissionController.addPermission
);

// Get all permissions for a module
router.get(
  "/:moduleId/permissions",
  modulePermissionController.getPermissions
);

// Add analytics questions for a module
router.post(
  "/:moduleId/analytics-questions",
  moduleAnalyticsController.addQuestion
);

// Get analytics questions for a module
router.get(
  "/:moduleId/analytics-questions",
  moduleAnalyticsController.getQuestions
);

module.exports = router;
