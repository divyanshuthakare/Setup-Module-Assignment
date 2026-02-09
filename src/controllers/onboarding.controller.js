const onboardingService = require("../services/onboarding.service");

exports.createOnboarding = async (req, res) => {
  try {
    // Handle tenant onboarding flow (step 1–2)
    const result = await onboardingService.createSchool(req.body);

    res.status(201).json(result);
  } catch (err) {
    // Onboarding validation or insert error
    res.status(400).json({ error: err.message });
  }
};

exports.getOnboarding = async (req, res) => {
  try {
    // Fetch full onboarding data for tenant
    const result = await onboardingService.getSchool(req.params.tenantId);

    res.status(200).json(result);
  } catch (err) {
    // Tenant not found
    res.status(404).json({ error: err.message });
  }
};
