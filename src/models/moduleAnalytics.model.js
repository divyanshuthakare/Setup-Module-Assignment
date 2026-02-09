const db = require("../config/db");

const addQuestion = (moduleId, key, text) => {
  // Add a new analytics question for a module
  return db.query(
    `
    INSERT INTO module_analytics_questions (
      module_id,
      question_key,
      question_text
    )
    VALUES ($1, $2, $3)
    RETURNING *;
    `,
    [moduleId, key, text]
  );
};

const getQuestions = (moduleId) => {
  // Fetch all analytics questions for a module
  return db.query(
    `
    SELECT
      id,
      question_key,
      question_text
    FROM module_analytics_questions
    WHERE module_id = $1
    ORDER BY question_key;
    `,
    [moduleId]
  );
};

module.exports = {
  addQuestion,
  getQuestions
};
