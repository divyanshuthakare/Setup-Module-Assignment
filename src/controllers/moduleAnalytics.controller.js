const ModuleAnalyticsService = require("../services/moduleAnalytics.service");

exports.addQuestion = async (req, res, next) => {
  try {
    // Add an analytics question for the module
    const { moduleId } = req.params;
    const { question_key, question_text } = req.body;

    const result = await ModuleAnalyticsService.addQuestion(
      moduleId,
      question_key,
      question_text
    );

    res.status(201).json({
      success: true,
      data: result.rows[0]
    });
  } catch (err) {
    next(err);
  }
};

exports.getQuestions = async (req, res, next) => {
  try {
    // Fetch analytics questions for the module
    const { moduleId } = req.params;

    const result = await ModuleAnalyticsService.getQuestions(moduleId);

    res.json({
      success: true,
      data: result.rows
    });
  } catch (err) {
    next(err);
  }
};
