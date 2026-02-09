const TosService = require("../services/tos.service");

// CREATE
async function createTos(req, res, next) {
  try {
    // Create a new Terms of Service entry
    const data = await TosService.createTosService(req.body);

    res.status(201).json({
      success: true,
      message: "TOS created successfully",
      data
    });
  } catch (err) {
    next(err);
  }
}

// GET ALL
async function getAllTos(req, res, next) {
  try {
    // Fetch all TOS records
    const data = await TosService.getAllTosService();

    res.json({ success: true, data });
  } catch (err) {
    next(err);
  }
}

// GET ACTIVE
async function getActiveTos(req, res, next) {
  try {
    // Fetch active TOS for institute type
    const data = await TosService.getActiveTosService(
      req.params.instituteType
    );

    res.json({ success: true, data });
  } catch (err) {
    next(err);
  }
}

// GET BY STATUS
async function getTosByStatus(req, res, next) {
  try {
    // Fetch TOS filtered by status
    const data = await TosService.getTosByStatusService(req.params.status);

    res.json({ success: true, data });
  } catch (err) {
    next(err);
  }
}

// ACCEPT
async function acceptTos(req, res, next) {
  try {
    // Accept TOS and record audit details
    await TosService.acceptTosService({
      tenant_id: req.body.tenant_id,
      tos_id: req.body.tos_id,
      accepted_by: req.body.accepted_by,
      ip_address: req.ip,
      user_agent: req.headers["user-agent"]
    });

    res.json({
      success: true,
      message: "TOS accepted successfully"
    });
  } catch (err) {
    next(err);
  }
}

async function checkTosAccepted(req, res, next) {
  try {
    // Verify if tenant has accepted required TOS
    const { tenantId, instituteType } = req.params;

    const accepted = await TosService.checkTosAcceptedService(
      tenantId,
      instituteType
    );

    if (!accepted) {
      return res.status(403).json({
        success: false,
        code: "TOS_NOT_ACCEPTED",
        message: "Please accept Terms of Service to continue"
      });
    }

    res.json({ success: true });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  createTos,
  getAllTos,
  getActiveTos,
  getTosByStatus,
  acceptTos,
  checkTosAccepted
};
