const ThemeService = require("../services/theme.service");

exports.saveTheme = async (req, res) => {
  try {
    // Save or update theme for the given tenant
    const { tenantId } = req.params;
    const data = await ThemeService.saveTheme(tenantId, req.body);

    res.status(200).json({ success: true, data });
  } catch (err) {
    // Handle validation or save errors
    res.status(400).json({ success: false, message: err.message });
  }
};

exports.getTheme = async (req, res) => {
  try {
    // Fetch theme configuration for tenant
    const { tenantId } = req.params;
    const data = await ThemeService.getTheme(tenantId);

    res.status(200).json({ success: true, data });
  } catch (err) {
    // Theme not found or invalid tenant
    res.status(404).json({ success: false, message: err.message });
  }
};
