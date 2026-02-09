const ModuleAnalyticsModel = require("../models/moduleAnalytics.model");

const addQuestion = (moduleId, key, text) => {
  // Add a new analytics question for a module
  return ModuleAnalyticsModel.addQuestion(moduleId, key, text);
};

const getQuestions = (moduleId) => {
  // Fetch all analytics questions for a module
  return ModuleAnalyticsModel.getQuestions(moduleId);
};

module.exports = {
  addQuestion,
  getQuestions
};
