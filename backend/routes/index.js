var express = require('express');
var router = express.Router();

/* GET home page & status dashboard for Mobile, Tablet & Desktop WebApp */
router.get('/', function(req, res, next) {
  res.render('index', { 
    title: 'Forever WebApp API',
    status: 'online',
    timestamp: new Date().toISOString()
  });
});

/* GET /api/health endpoint for PWA connectivity check */
router.get('/api/health', function(req, res) {
  res.status(200).json({
    success: true,
    service: 'Forever WebApp Backend API',
    status: 'healthy',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
  });
});

module.exports = router;
