const nodemailer = require('nodemailer');
require('dotenv').config();

const port = Number(process.env.MAIL_PORT || 587);

const transporter = nodemailer.createTransport({
  host: process.env.MAIL_HOST,
  port,
  secure: port === 465,
  auth: {
    user: process.env.MAIL_USER,
    pass: process.env.MAIL_PASSWORD,
  },
});

module.exports = transporter;
