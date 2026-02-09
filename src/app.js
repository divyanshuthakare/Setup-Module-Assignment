const express = require("express");
const cors = require("cors");

const app = express();

/* -------------------- MIDDLEWARES -------------------- */

// Enable CORS for cross-origin requests
app.use(cors());

// Parse incoming JSON requests
app.use(express.json());

// Parse URL-encoded data (forms, etc.)
app.use(express.urlencoded({ extended: true }));

/* -------------------- CORE ROUTES -------------------- */

// Terms of Service APIs
const tosRoutes = require("./routes/tos.routes");

// Onboarding flow (step 1–3)
const onboardingRoutes = require("./routes/onboarding.routes");
const locationRegionalRoutes = require("./routes/locationRegional.routes");

// User and role management
const userRoutes = require("./routes/user.routes");
const roleRoutes = require("./routes/roles.routes");

// Theme configuration
const themeRoutes = require("./routes/theme.routes");

// // Terminology setup (step 5)
// const terminologyRoutes = require("./routes/terminology.routes");

// Subscription handling (step 6)
const subscriptionRoutes = require("./routes/subscription.routes");

/* -------------------- MODULE SYSTEM (STEP-4) -------------------- */

// Module master APIs (admin side)
const moduleRoutes = require("./routes/module.routes");

// Tenant-module mapping and enable/disable
const tenantModuleRoutes = require("./routes/tenantModule.routes");

/* -------------------- ROUTE REGISTRATION -------------------- */

// Terms of Service
app.use("/api/tos", tosRoutes);

// Onboarding
app.use("/api/onboarding", onboardingRoutes);
app.use("/api/onboarding", locationRegionalRoutes);

// Users & Roles
app.use("/api/users", userRoutes);
app.use("/api/roles", roleRoutes);

// Theme
app.use("/api/theme", themeRoutes);

// // Terminology
// app.use("/api/terminology", terminologyRoutes);

// Module system
app.use("/api/modules", moduleRoutes);
app.use("/api/tenants", tenantModuleRoutes);

// Subscription
app.use("/api/subscription", subscriptionRoutes);

/* -------------------- HEALTH CHECK -------------------- */

// Simple API to verify service is running
app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    service: "SchoolCoreOS Backend",
    status: "OK"
  });
});

/* -------------------- 404 HANDLER -------------------- */

// Handles unknown routes
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found"
  });
});

/* -------------------- ERROR HANDLER -------------------- */

// Centralized error handling
app.use((err, req, res, next) => {
  console.error(err);

  res.status(err.status || 500).json({
    success: false,
    message: err.message || "Internal Server Error"
  });
});

module.exports = app;
