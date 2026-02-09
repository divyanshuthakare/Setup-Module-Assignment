const Model = require("../models/moduleTypeConfig.model");

const createTypeConfigService = (payload) => {
  // Create module type configuration entry
  return Model.createTypeConfig(payload);
};

module.exports = { createTypeConfigService };
