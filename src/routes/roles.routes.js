const express = require("express");
const router = express.Router();

/* Controllers */
const roleController = require("../controllers/role.controller");
const rolePermissionController = require("../controllers/rolePermission.controller");

/* ======================================================
   ROLE (Tenant-wise)
   ====================================================== */

// Create a new role for a tenant
// POST /api/roles
router.post("/", roleController.createRole);

// Fetch roles by tenant
// GET /api/roles?tenantId=UUID
router.get("/", roleController.getRolesByTenant);

// Update role status (ACTIVE / INACTIVE)
// PATCH /api/roles/:roleId/status
router.patch("/:roleId/status", roleController.updateRoleStatus);

/* ======================================================
   ROLE ↔ PERMISSIONS
   ====================================================== */

// Assign a permission to a role
// POST /api/roles/:roleId/permissions
router.post(
  "/:roleId/permissions",
  rolePermissionController.assignPermission
);

// Get all permissions assigned to a role
// GET /api/roles/:roleId/permissions
router.get(
  "/:roleId/permissions",
  rolePermissionController.getRolePermissions
);

module.exports = router;
