// Conecta a MongoDB con mongoose usando `MONGODB_URI` y `MONGODB_DB`
const mongoose = require('mongoose');
require('dotenv').config();

const connectMongo = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI, {
      dbName: process.env.MONGODB_DB,
    });
    console.log(`✅ MongoDB: Connected to ${conn.connection.name}`);
  } catch (error) {
    console.error(`❌ MongoDB Error: ${error.message}`);
    process.exit(1);
  }
};

module.exports = connectMongo;