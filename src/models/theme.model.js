// UPSERT theme (create or update)
exports.upsertTheme = async (client, tenantId, theme) => {
  // Insert new theme or update existing one for tenant
  const { rows } = await client.query(
    `
    INSERT INTO tenant_theme_settings
      (tenant_id, splash_color, show_logo, show_tagline, logo_url)
    VALUES ($1,$2,$3,$4,$5)
    ON CONFLICT (tenant_id)
    DO UPDATE SET
      splash_color = EXCLUDED.splash_color,
      show_logo = EXCLUDED.show_logo,
      show_tagline = EXCLUDED.show_tagline,
      logo_url = EXCLUDED.logo_url,
      updated_at = NOW()
    RETURNING *
    `,
    [
      tenantId,
      theme.splashColor,
      theme.showLogo,
      theme.showTagline,
      theme.logoUrl || null,
    ]
  );

  return rows[0];
};

// GET theme by tenant
exports.getThemeByTenant = async (client, tenantId) => {
  // Fetch theme configuration for a specific tenant
  const { rows } = await client.query(
    `SELECT * FROM tenant_theme_settings WHERE tenant_id = $1`,
    [tenantId]
  );

  if (!rows.length) {
    throw new Error("Theme not found");
  }

  return rows[0];
};
