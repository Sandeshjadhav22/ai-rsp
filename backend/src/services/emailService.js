// src/services/emailService.js
import dotenv from 'dotenv';
dotenv.config();
import nodemailer from 'nodemailer';

const user = process.env.GMAIL_USER;
const pass = process.env.GMAIL_APP_PASSWORD;

if (!user || !pass) {
  console.warn('⚠️ GMAIL_USER or GMAIL_APP_PASSWORD not set. Email sending will fail.');
}

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user,
    pass
  }
});

/**
 * Sends a plain text email.
 */
export async function sendEmail({ to, subject, text, html }) {
  if (!user || !pass) {
    throw new Error('Gmail credentials not configured');
  }

  const mailOptions = {
    from: user,
    to,
    subject,
    text,
    html
  };

  const info = await transporter.sendMail(mailOptions);
  console.log('📧 Email sent:', info.messageId);
  return info;
}
