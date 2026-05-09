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

const publishMessage = async (message) => {
  try {
    const ch = await getChannel();
    ch.sendToQueue(QUEUE_NAME, Buffer.from(JSON.stringify(message)), { persistent: true });
    console.log(`Message published to ${QUEUE_NAME}:`, message);
  } catch (err) {
    console.error('Failed to publish message to RabbitMQ:', err.message);
  }
};

module.exports = { getChannel, publishMessage, QUEUE_NAME };
