const pool = require("../config/db");
const ThemeModel = require("../models/theme.model");

exports.saveTheme = async (tenantId, theme) => {
  // Get DB client for theme operation
  const client = await pool.connect();
  try {
    // Insert or update theme for tenant
    return await ThemeModel.upsertTheme(client, tenantId, theme);
  } finally {
    // Ensure client is released
    client.release();
  }
};

exports.getTheme = async (tenantId) => {
  // Fetch theme configuration for tenant
  const client = await pool.connect();
  try {
    return await ThemeModel.getThemeByTenant(client, tenantId);
  } finally {
    // Release client back to pool
    client.release();
  }
};
