const nodemailer = require("nodemailer");
// require("dotenv").config();

// Create a test account or replace with real credentials.

const transporter = nodemailer.createTransport({
  host: process.env.MAIL_HOST,
  port: process.env.MAIL_PORT,
  secure: true, // true for 465, false for other ports
  service: "gmail",
  auth: {
    user: process.env.MAIL_USERNAME,
    pass: process.env.MAIL_PASSWORD,
  },
});

// Wrap in an async IIFE so we can use await.
const sendMail = async (email, content, body) => {
  const info = await transporter.sendMail({
    from: '"lambi son s" <ambebenjamen5.@email>',
    to: email,
    subject: content,
    // plain‑text body
    html: body, // HTML body
  });

  console.log("Message sent:", info.messageId);
};
exports.sendMail = sendMail;

// Uncomment to test sending mail
// sendMail().catch(console.error);
