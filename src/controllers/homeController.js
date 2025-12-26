/**
 * Home Controller
 */
exports.home = (req, res) => {
  res.json({
    success: true,
    message: 'Welcome to the Express MVC API'
  });
};

/**
 * About Controller
 */
exports.about = (req, res) => {
  res.json({
    success: true,
    description: 'This is a simple Express.js server built using MVC architecture.'
  });
};

/**
 * Contact Controller
 */
exports.contact = (req, res) => {
  res.json({
    success: true,
    contact: {
      email: 'support@example.com',
      phone: '+251-900-000-000'
    }
  });
};

/**
 * Dynamic Data Controller
 */
exports.dynamicData = (req, res) => {
  const currentTime = new Date().toISOString();

  res.json({
    success: true,
    time: currentTime,
    greeting: 'Hello! This data is generated dynamically.'
  });
};

/**
 * Echo JSON Controller (POST)
 */
exports.echoJson = (req, res, next) => {
  const body = req.body;

  // Basic validation
  if (!body || Object.keys(body).length === 0) {
    const error = new Error('Request body must contain valid JSON');
    error.statusCode = 400;
    return next(error);
  }

  res.status(200).json({
    success: true,
    received: body
  });
};
