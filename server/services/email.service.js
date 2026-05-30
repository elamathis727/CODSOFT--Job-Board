const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || 'smtp.gmail.com',
  port: process.env.SMTP_PORT || 587,
  secure: false,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

/**
 * Send an email
 * @param {string} to
 * @param {string} subject
 * @param {string} htmlContent
 */
const sendEmail = async (to, subject, htmlContent) => {
  // Skip sending if credentials are not configured
  if (!process.env.SMTP_USER || !process.env.SMTP_PASS) {
    console.log('Email skipped: SMTP credentials not configured');
    return null;
  }

  try {
    const info = await transporter.sendMail({
      from: `"Job Board Admin" <${process.env.SMTP_USER}>`,
      to,
      subject,
      html: htmlContent,
    });
    console.log('Email sent: %s', info.messageId);
    return info;
  } catch (error) {
    // Log the error but DO NOT throw it
    // This prevents email failure from crashing the whole request
    console.error('Error sending email (non-critical):', error.message);
    return null;
  }
};

exports.sendEmail = sendEmail;

exports.sendApplicationConfirmation = async (email, jobTitle) => {
  const subject = `Application Received: ${jobTitle}`;
  const html = `<h3>Application Confirmation</h3>
    <p>Your application for <strong>${jobTitle}</strong> 
    has been received successfully.</p>`;
  return sendEmail(email, subject, html);
};

exports.sendApplicationStatusChange = async (email, jobTitle, status) => {
  const subject = `Application Status Update: ${jobTitle}`;
  const html = `<h3>Status Update</h3>
    <p>Your application status for <strong>${jobTitle}</strong> 
    is now: <strong>${status}</strong>.</p>`;
  return sendEmail(email, subject, html);
};

exports.sendNewApplicantNotification = async (email, jobTitle, applicantName) => {
  const subject = `New Applicant for ${jobTitle}`;
  const html = `<h3>New Applicant</h3>
    <p><strong>${applicantName}</strong> has applied for your job posting: 
    <strong>${jobTitle}</strong>.</p>`;
  return sendEmail(email, subject, html);
};

exports.sendWelcomeEmail = async (email, role) => {
  const subject = `Welcome to Job Board!`;
  const html = `<h3>Welcome!</h3>
    <p>Thank you for registering as a ${role}.</p>`;
  return sendEmail(email, subject, html);
};