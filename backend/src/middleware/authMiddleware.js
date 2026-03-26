const jwt = require('jsonwebtoken');
const User = require('../models/User');

function getJwtSecret() {
  if (process.env.JWT_SECRET) return process.env.JWT_SECRET;
  return 'dev_jwt_secret_change_me';
}

async function authJWT(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader) {
    return res.sendStatus(401);
  }

  const token = authHeader.split(' ')[1];
  jwt.verify(token, getJwtSecret(), async (err, userPayload) => {
    if (err) return res.sendStatus(403);

    req.user = await User.findById(userPayload.id);
    next();
  });
}

module.exports = authJWT;
