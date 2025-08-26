const nodemailer = require("nodemailer");

const kirimEmail = (options) => {
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: process.env.SMTP_PORT,
    secure: false,
    requireTLS: true,
    auth: {
      user: process.env.SMTP_EMAIL,
      pass: process.env.SMTP_PASSWORD,
    },
  });

  return transporter
    .sendMail(options)
    .then((info) => console.log(`Email sent: ${info.response}`))
    .catch((err) => console.log(`Email error: ${err}`));
};

module.exports = kirimEmail;
