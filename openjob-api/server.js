require('dotenv').config();
const express = require('express');
const cors = require('cors');
const apiRoutes = require('./src/routes');
const { errorHandler } = require('./src/middlewares/errorHandler');
const pool = require('./src/config/db');

const app = express();

// middleware
app.use(cors());
app.use(express.json());

// route
app.use(apiRoutes);

// error handler (WAJIB PALING BAWAH)
app.use(errorHandler);

// ambil dari .env
const PORT = process.env.PORT || 5000;
const HOST = process.env.HOST || 'localhost';

const logDbIdentity = async () => {
  try {
    const result = await pool.query(`
      SELECT current_database(),
             current_user,
             current_schema(),
             inet_server_addr(),
             inet_server_port(),
             current_setting('data_directory', true) as data_directory
    `);
    const row = result.rows[0];
    console.log('DB identity:', row);
  } catch (err) {
    console.error('Failed to fetch DB identity:', err.message);
  }
};

app.listen(PORT, HOST, () => {
  console.log(`Server running on http://${HOST}:${PORT}`);
  logDbIdentity();
});