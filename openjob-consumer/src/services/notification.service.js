const pool = require('../config/db');
const transporter = require('../config/mailer');

class ApplicationNotFoundError extends Error {
  constructor(applicationId) {
    super(`Application not found: ${applicationId}`);
    this.name = 'ApplicationNotFoundError';
  }
}

const buildEmailText = (data) => {
  const appliedAt = data.applied_at ? new Date(data.applied_at).toISOString() : '-';
  return [
    'A new job application has been submitted.',
    '',
    `Applicant Name: ${data.applicant_name}`,
    `Applicant Email: ${data.applicant_email}`,
    `Applied At: ${appliedAt}`,
    '',
    `Job Title: ${data.job_title || '-'}`,
    `Company: ${data.company_name || '-'}`,
  ].join('\n');
};

const notifyJobOwner = async (applicationId) => {
  const result = await pool.query(
    `SELECT a.id as application_id,
            a.created_at as applied_at,
            u_app.name as applicant_name,
            u_app.email as applicant_email,
            j.title as job_title,
            c.name as company_name,
            u_owner.email as owner_email,
            u_owner.name as owner_name
     FROM applications a
     JOIN users u_app ON u_app.id = a.user_id
     JOIN jobs j ON j.id = a.job_id
     JOIN companies c ON c.id = j.company_id
     LEFT JOIN users u_owner ON u_owner.id = c.user_id
     WHERE a.id = $1`,
    [applicationId]
  );

  if (!result.rows.length) {
    throw new ApplicationNotFoundError(applicationId);
  }

  const data = result.rows[0];
  if (!data.owner_email) {
    throw new Error('Job owner email not found');
  }

  const subject = `New Application for ${data.job_title || 'a Job'}`;
  const text = buildEmailText(data);

  await transporter.sendMail({
    from: process.env.MAIL_USER,
    to: data.owner_email,
    subject,
    text,
  });

  return { applicationId, to: data.owner_email };
};

module.exports = { notifyJobOwner, ApplicationNotFoundError };
