require("dotenv").config(); 
// Load environment variables from .env file

const app = require("./src/app");  
// Import the main Express app

const PORT = process.env.PORT || 3000;
// Use PORT from env, fallback to 3000

app.listen(PORT, () => {
  // Start server and log status
  console.log(`Server running on port ${PORT}`);
});
