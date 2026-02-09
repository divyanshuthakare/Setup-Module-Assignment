const userService = require("../services/user.service");

// GET USER
exports.getUserById = async (req, res) => {
  try {
    // Fetch user by ID from service layer
    const user = await userService.getUserById(req.params.userId);

    res.status(200).json({
      success: true,
      data: user,
    });
  } catch (err) {
    // User not found or invalid ID
    res.status(404).json({
      success: false,
      message: err.message,
    });
  }
};

// CREATE USER
exports.createUser = async (req, res) => {
  try {
    // Create user with request payload
    const user = await userService.createUser(req.body);

    res.status(201).json({
      success: true,
      data: user,
    });
  } catch (err) {
    // Validation or insert error
    res.status(400).json({
      success: false,
      message: err.message,
    });
  }
};
