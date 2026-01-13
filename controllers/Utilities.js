//const { db } = require('../db.js');

exports.getBaseUrl = (req) => {
  const protocol = req.protocol || (req.connection && req.connection.encrypted ? 'https' : 'http');
  return `${protocol}://${req.get('host')}`;
};