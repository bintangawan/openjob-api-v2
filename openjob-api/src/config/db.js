const { Pool } = require('pg');
require('dotenv').config();

const pool = new Pool(); // Otomatis membaca PG* dari .env
module.exports = pool;