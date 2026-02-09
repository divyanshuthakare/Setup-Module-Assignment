/* -------------------- GET USER BY ID -------------------- */
exports.findById = async (client, userId) => {
  // Fetch user details by primary key
  const { rows } = await client.query(
    `
    SELECT
      id,
      tenant_id,
      role,
      email,
      mobile,
      is_verified,
      status,
      created_at
    FROM users
    WHERE id = $1
    `,
    [userId],
  );

  // Throw error if user does not exist
  if (!rows.length) {
    throw new Error("User not found");
  }

  return rows[0];
};

/* -------------------- CREATE USER -------------------- */
exports.create = async (client, data) => {
  const { tenant_id, email, mobile } = data;

  // Insert a new user with default role and status
  const { rows } = await client.query(
    `
    INSERT INTO users (
      tenant_id,
      role,
      email,
      mobile,
      is_verified,
      status
    )
    VALUES (
      $1,
      'USER',
      $2,
      $3,
      false,
      'ACTIVE'
    )
    RETURNING
      id,
      tenant_id,
      role,
      email,
      mobile,
      is_verified,
      status,
      created_at
    `,
    [tenant_id, email, mobile],
  );

  return rows[0];
};
