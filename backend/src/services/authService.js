const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

function getJwtSecret() {
  if (process.env.JWT_SECRET) return process.env.JWT_SECRET;
  console.warn('JWT_SECRET no definido. Usando clave temporal de desarrollo.');
  return 'dev_jwt_secret_change_me';
}

class AuthService {
  async register(username, password) {
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = new User({ username, password: hashedPassword });
    await user.save();
    return user;
  }

  async login(username, password) {
    const user = await User.findOne({ username });
    if (!user) return null;

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return null;

    const payload = { id: user.id, username: user.username, role: user.role };
    const token = jwt.sign(payload, getJwtSecret(), { expiresIn: '1h' });
    return token;
  }
}

module.exports = new AuthService();
