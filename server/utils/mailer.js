import nodemailer from 'nodemailer';

export function createTransport() {
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT || 587),
    secure: false,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });
  return transporter;
}

export async function sendMail({ to, subject, html }) {
  const transporter = createTransport();
  const from = process.env.SMTP_FROM || 'reservations@hotel-kai.com';
  return transporter.sendMail({ from, to, subject, html });
}
