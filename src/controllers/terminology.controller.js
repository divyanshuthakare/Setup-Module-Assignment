// const terminologyService = require("../services/terminology.service");

// /**
//  * POST /api/tenants/:tenantId/terminologies
//  */
// exports.saveTerminology = async (req, res) => {
//   try {
//     const { tenantId } = req.params;
//     const { section_code, language_code, terms } = req.body;

//     // Basic payload validation
//     if (!section_code || !language_code || !Array.isArray(terms)) {
//       return res.status(400).json({
//         success: false,
//         message: "section_code, language_code and terms[] are required"
//       });
//     }

//     // Save or update terminology definitions
//     await terminologyService.saveTerminology({
//       tenantId,
//       section_code,
//       language_code,
//       terms
//     });

//     return res.status(200).json({
//       success: true,
//       message: "Terminology saved successfully"
//     });
//   } catch (error) {
//     // Log error for debugging
//     console.error("saveTerminology error:", error);

//     return res.status(500).json({
//       success: false,
//       message: "Failed to save terminology",
//       error: error.message
//     });
//   }
// };

// /**
//  * GET /api/tenants/:tenantId/terminologies
//  * ?section_code=INFRA&language_code=ENGLISH
//  */
// exports.getTerminology = async (req, res) => {
//   try {
//     const { tenantId } = req.params;
//     const { section_code, language_code } = req.query;

//     // Validate required query params
//     if (!section_code || !language_code) {
//       return res.status(400).json({
//         success: false,
//         message: "section_code and language_code are required"
//       });
//     }

//     // Fetch terminology for section and language
//     const data = await terminologyService.getTerminology({
//       tenantId,
//       section_code,
//       language_code
//     });

//     return res.status(200).json({
//       success: true,
//       data
//     });
//   } catch (error) {
//     // Log error for troubleshooting
//     console.error("getTerminology error:", error);

//     return res.status(500).json({
//       success: false,
//       message: "Failed to fetch terminology",
//       error: error.message
//     });
//   }
// };
