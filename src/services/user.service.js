const pool = require("../config/db");
const userModel = require("../models/user.model");

// GET USER
exports.getUserById = async (userId) => {
  // Fetch single user by ID
  const client = await pool.connect();
  try {
    return await userModel.findById(client, userId);
  } finally {
    // Release DB client
    client.release();
  }
};

// CREATE USER
exports.createUser = async (data) => {
  // Create a new user record
  const client = await pool.connect();
  try {
    return await userModel.create(client, data);
  } finally {
    // Always release client
    client.release();
  }
};
