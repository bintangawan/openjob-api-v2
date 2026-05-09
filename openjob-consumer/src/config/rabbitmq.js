const amqp = require('amqplib');
require('dotenv').config();

const QUEUE_NAME = 'application_created';

let connection = null;
let channel = null;

const getChannel = async () => {
  if (channel) return channel;

  const host = process.env.RABBITMQ_HOST || 'localhost';
  const port = process.env.RABBITMQ_PORT || 5672;
  const user = process.env.RABBITMQ_USER || 'guest';
  const password = process.env.RABBITMQ_PASSWORD || 'guest';
  const amqpUrl = process.env.AMQP_URL || `amqp://${user}:${password}@${host}:${port}`;

  connection = await amqp.connect(amqpUrl);
  channel = await connection.createChannel();
  await channel.assertQueue(QUEUE_NAME, { durable: true });

  console.log('Connected to RabbitMQ');
  return channel;
};

const closeConnection = async () => {
  if (channel) await channel.close();
  if (connection) await connection.close();
};

module.exports = { getChannel, closeConnection, QUEUE_NAME };
