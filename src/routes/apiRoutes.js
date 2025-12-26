const express = require('express');
const {
  home,
  about,
  contact,
  dynamicData,
  echoJson
} = require('../controllers/homeController');

const router = express.Router();

/**
 * Routes mapping (NO logic here)
 */
router.get('/', home);
router.get('/about', about);
router.get('/contact', contact);
router.get('/dynamic', dynamicData);
router.post('/echo', echoJson);

module.exports = router;
