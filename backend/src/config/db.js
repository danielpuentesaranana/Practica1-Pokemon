const mongoose = require('mongoose');

async function connectDB() {
  try {
    const mongoUri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/productos';
    await mongoose.connect(mongoUri);
    console.log('Conectado a MongoDB');
  } catch (err) {
    console.error('Error de conexion a MongoDB:', err.message);
    process.exit(1);
  }
}

module.exports = connectDB;
