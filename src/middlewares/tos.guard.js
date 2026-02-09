// src/middlewares/tos.guard.js
const TosService = require("../services/tos.service");

module.exports = async (req, res, next) => {
  try {
    // Resolve tenant and institute type from request
    const tenantId = req.body.tenant_id || req.params.tenantId;
    const instituteType =
      req.body.institute_type || req.params.instituteType;

    // Validate required identifiers
    if (!tenantId) {
      return res.status(400).json({
        success: false,
        message: "tenant_id required"
      });
    }

    if (!instituteType) {
      return res.status(400).json({
        success: false,
        message: "institute_type required"
      });
    }

    // Check whether required TOS is accepted
    const accepted = await TosService.checkTosAcceptedService(
      tenantId,
      instituteType
    );

    if (!accepted) {
      return res.status(403).json({
        success: false,
        code: "TOS_NOT_ACCEPTED",
        message: "TOS not accepted. Complete Step-2 first."
      });
    }

    // Allow request to proceed
    next();
  } catch (err) {
    next(err);
  }
};
