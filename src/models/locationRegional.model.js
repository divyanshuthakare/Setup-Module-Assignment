async function upsertTenantAddress(client, tenantId, address) {
  // Insert or update tenant address details
  const { rows } = await client.query(
    `
    INSERT INTO tenant_addresses
      (tenant_id, country_code, state_code, city, postal_code, address_line, latitude, longitude)
    VALUES ($1,$2,$3,$4,$5,$6,$7,$8)
    ON CONFLICT (tenant_id)
    DO UPDATE SET
      country_code = EXCLUDED.country_code,
      state_code   = EXCLUDED.state_code,
      city         = EXCLUDED.city,
      postal_code  = EXCLUDED.postal_code,
      address_line = EXCLUDED.address_line,
      latitude     = EXCLUDED.latitude,
      longitude    = EXCLUDED.longitude,
      updated_at   = NOW()
    RETURNING *
    `,
    [
      tenantId,
      address.country_code,
      address.state_code,
      address.city,
      address.postal_code,
      address.address_line,
      address.latitude || null,
      address.longitude || null
    ]
  );

  return rows[0];
}

async function upsertRegionalSettings(client, tenantId, regional) {
  // Insert or update regional configuration for tenant
  const { rows } = await client.query(
    `
    INSERT INTO tenant_regional_settings
      (tenant_id, time_zone, working_days)
    VALUES ($1,$2,$3)
    ON CONFLICT (tenant_id)
    DO UPDATE SET
      time_zone    = EXCLUDED.time_zone,
      working_days = EXCLUDED.working_days,
      updated_at   = NOW()
    RETURNING *
    `,
    [
      tenantId,
      regional.time_zone,
      regional.working_days
    ]
  );

  return rows[0];
}

async function getLocationRegionalByTenant(client, tenantId) {
  // Fetch combined address and regional settings for tenant
  const { rows } = await client.query(
    `
    SELECT
      a.country_code,
      a.state_code,
      a.city,
      a.postal_code,
      a.address_line,
      a.latitude,
      a.longitude,
      r.time_zone,
      r.working_days
    FROM tenant_addresses a
    JOIN tenant_regional_settings r
      ON r.tenant_id = a.tenant_id
    WHERE a.tenant_id = $1
    `,
    [tenantId]
  );

  return rows[0] || null;
}

async function getTenantAddress(client, tenantId) {
  // Fetch only tenant address data
  const { rows } = await client.query(
    `
    SELECT
      country_code,
      state_code,
      city,
      postal_code,
      address_line,
      latitude,
      longitude
    FROM tenant_addresses
    WHERE tenant_id = $1
    `,
    [tenantId]
  );

  return rows[0] || null;
}

module.exports = {
  upsertTenantAddress,
  upsertRegionalSettings,
  getLocationRegionalByTenant,
  getTenantAddress
};
