require('dotenv').config();
const { getChannel, closeConnection, QUEUE_NAME } = require('./config/rabbitmq');
const { notifyJobOwner, ApplicationNotFoundError } = require('./services/notification.service');
const pool = require('./config/db');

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

const start = async () => {
  const channel = await getChannel();
  channel.prefetch(1);

  await logDbIdentity();

  channel.consume(
    QUEUE_NAME,
    async (msg) => {
      if (!msg) return;
      try {
        const payload = JSON.parse(msg.content.toString());
        const applicationId = payload.application_id;
        if (!applicationId) throw new Error('Missing application_id');

        console.log('Message received:', { applicationId });
        const result = await notifyJobOwner(applicationId);
        console.log('Email sent:', result);
        channel.ack(msg);
      } catch (err) {
        if (err instanceof ApplicationNotFoundError) {
          console.warn(err.message);
          channel.ack(msg);
          return;
        }

        console.error('Failed to process message:', err.message);
        channel.nack(msg, false, false);
      }
    },
    { noAck: false }
  );

  console.log(`Consumer is running. Waiting for messages in ${QUEUE_NAME}...`);
};

start().catch((err) => {
  console.error('Consumer failed to start:', err);
  process.exit(1);
});

process.on('SIGINT', async () => {
  try {
    await closeConnection();
  } finally {
    process.exit(0);
  }
});
