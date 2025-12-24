// email.service.js
import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "ssk477693@gmail.com",
    pass: "sosuosppcmuooiov",
  },
});

export async function sendEmail(to, subject, text) {
  try {
    const info = await transporter.sendMail({
      from: "ssk477693@gmail.com",
      to,
      subject,
      text,
    });

    console.log("Email sent:", info.messageId);
    return true;
  } catch (err) {
    console.error("Email Error:", err);
    return false;
  }
}
