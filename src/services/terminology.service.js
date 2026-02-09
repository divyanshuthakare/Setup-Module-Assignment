// const model = require("../models/terminology.model");

// exports.saveTerminology = async ({
//   tenantId,
//   section_code,
//   language_code,
//   terms
// }) => {
//   // Resolve institute type for tenant
//   const instituteType = await model.getTenantInstituteType(tenantId);

//   // Upsert each terminology entry
//   for (const term of terms) {
//     const keyId = await model.getTerminologyKeyId(term.key_code);

//     await model.upsertTerminologyDefinition({
//       terminologyKeyId: keyId,
//       instituteType,
//       languageCode: language_code,
//       label: term.label
//     });
//   }
// };

// exports.getTerminology = async ({
//   tenantId,
//   section_code,
//   language_code
// }) => {
//   // Fetch terminology mapped to section and language
//   return model.getTerminologyBySection({
//     tenantId,
//     sectionCode: section_code,
//     languageCode: language_code
//   });
// };
