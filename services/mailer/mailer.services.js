const nodemailer = require("nodemailer");
const fs = require("fs");
const path = require("path");

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

const loadTemplate = (templateName, replacements) => {
  let templatePath = path.join(__dirname, templateName);
  
  if (!fs.existsSync(templatePath)) {
    // Try looking in the parent directory
    templatePath = path.join(__dirname, "..", templateName);
    if (!fs.existsSync(templatePath)) {
      throw new Error(`Template file not found at: ${templatePath}`);
    }
  }

  let html = fs.readFileSync(templatePath, "utf8");
  for (const key in replacements) {
    html = html.replace(new RegExp(`{{${key}}}`, "g"), replacements[key]);
  }
  return html;
};

exports.sendOtpEmail = async (email, otp) => {
  if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
    throw new Error("Server email configuration is missing.");
  }

  console.log(`Attempting to send OTP to: ${email}`);

  try {
    const html = loadTemplate("otpVerificationTemplate.html", { otp });

    const info = await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: email,
      subject: "Password Reset OTP",
      html: html,
    });
    
    console.log("OTP Email sent successfully. Message ID:", info.messageId);
  } catch (error) {
    console.error("Error sending OTP email:", error);
    throw error;
  }
};

exports.sendWelcomeEmail = async (email, name, role) => {
  if (process.env.EMAIL_USER && process.env.EMAIL_PASS) {
    try {
      const html = loadTemplate("newUserAddedTemplate.html", { name, role });

      const info = await transporter.sendMail({
        from: process.env.EMAIL_USER,
        to: email,
        subject: "Welcome to Today's Shoes",
        html: html,
      });
      console.log("Welcome Email sent. Message ID:", info.messageId);
    } catch (error) {
      console.error("Error sending welcome email:", error);
    }
  }
};