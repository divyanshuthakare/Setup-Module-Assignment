// const db = require("../config/db");

// /**
//  * Get institute_type of tenant
//  */
// exports.getTenantInstituteType = async (tenantId) => {
//   // Fetch institute type for the given tenant
//   const res = await db.query(
//     `SELECT institute_type FROM tenants WHERE id = $1`,
//     [tenantId]
//   );

//   return res.rows[0]?.institute_type;
// };

// /**
//  * Get terminology_key id by key_code
//  */
// exports.getTerminologyKeyId = async (keyCode) => {
//   // Resolve terminology key ID from key code
//   const res = await db.query(
//     `SELECT id FROM terminology_keys WHERE key_code = $1`,
//     [keyCode]
//   );

//   return res.rows[0]?.id;
// };

// /**
//  * Upsert terminology definition
//  */
// exports.upsertTerminologyDefinition = async ({
//   terminologyKeyId,
//   instituteType,
//   languageCode,
//   label
// }) => {
//   // Insert or update default terminology label
//   await db.query(
//     `
//     INSERT INTO terminology_definitions
//       (terminology_key_id, institute_type, language_code, default_label)
//     VALUES ($1, $2, $3, $4)
//     ON CONFLICT (terminology_key_id, institute_type, language_code)
//     DO UPDATE SET default_label = EXCLUDED.default_label
//     `,
//     [terminologyKeyId, instituteType, languageCode, label]
//   );
// };

// /**
//  * Fetch terminology for section
//  */
// exports.getTerminologyBySection = async ({
//   tenantId,
//   sectionCode,
//   languageCode
// }) => {
//   // Fetch section-wise terminology with tenant overrides if present
//   const res = await db.query(
//     `
//     SELECT
//       tk.key_code,
//       COALESCE(tto.custom_label, td.default_label) AS label
//     FROM terminology_sections ts
//     JOIN section_terminology_map stm ON stm.section_id = ts.id
//     JOIN terminology_keys tk ON tk.id = stm.terminology_key_id
//     JOIN terminology_definitions td
//       ON td.terminology_key_id = tk.id
//     JOIN tenants t ON t.id = $1
//       AND td.institute_type = t.institute_type
//     LEFT JOIN tenant_terminology_override tto
//       ON tto.terminology_definition_id = td.id
//       AND tto.tenant_id = $1
//     WHERE ts.section_code = $2
//       AND td.language_code = $3
//     ORDER BY tk.key_code
//     `,
//     [tenantId, sectionCode, languageCode]
//   );

//   return res.rows;
// };
