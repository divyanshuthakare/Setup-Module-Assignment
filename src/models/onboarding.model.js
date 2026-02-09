exports.insertTenant = async (client, data) => {
  // Create tenant (school / institute) record
  const res = await client.query(
    `INSERT INTO tenants
     (institute_type, name, tagline, domain, about, primary_language)
     VALUES ($1,$2,$3,$4,$5,$6)
     RETURNING *`,
    [
      data.instituteType,
      data.school.name,
      data.school.tagline,
      data.school.domain,
      data.school.about,
      data.school.primaryLanguage
    ]
  );

  return res.rows[0];
};

exports.insertSuperAdmin = async (client, tenantId, admin, passwordHash) => {
  // Create super admin user for the tenant
  const res = await client.query(
    `INSERT INTO users
     (tenant_id, role, email, mobile, password_hash)
     VALUES ($1,'SUPER_ADMIN',$2,$3,$4)
     RETURNING *`,
    [tenantId, admin.email, admin.mobile, passwordHash]
  );

  return res.rows[0];
};

exports.insertTheme = async (client, tenantId, theme) => {
  // Insert initial theme settings for tenant
  await client.query(
    `INSERT INTO tenant_theme_settings
     (tenant_id, splash_color, show_logo, show_tagline, logo_url)
     VALUES ($1,$2,$3,$4,$5)`,
    [
      tenantId,
      theme.splashColor,
      theme.showLogo,
      theme.showTagline,
      theme.logoUrl
    ]
  );
};

exports.insertLanguages = async (client, tenantId, languages) => {
  // Assign supported languages to tenant
  for (const lang of languages) {
    await client.query(
      `INSERT INTO tenant_languages (tenant_id, language_code)
       VALUES ($1,$2)`,
      [tenantId, lang]
    );
  }
};

exports.getTenantFullData = async (client, tenantId) => {
  // Fetch tenant details along with assigned languages
  const { rows } = await client.query(
    `
    SELECT
      t.*,
      COALESCE(
        json_agg(tl.language_code)
        FILTER (WHERE tl.language_code IS NOT NULL),
        '[]'
      ) AS languages
    FROM tenants t
    LEFT JOIN tenant_languages tl ON tl.tenant_id = t.id
    WHERE t.id = $1
    GROUP BY t.id
    `,
    [tenantId]
  );

  if (!rows.length) {
    throw new Error("Tenant not found");
  }

  return rows[0];
};
