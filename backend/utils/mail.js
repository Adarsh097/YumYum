import nodemailer from "nodemailer";
import dotenv from "dotenv";
dotenv.config();

const transporter = nodemailer.createTransport({
  service: "Gmail",
  port: 465,
  secure: true, // Use true for port 465, false for port 587
  auth: {
    user: process.env.EMAIL,
    pass: process.env.APP_PASSWORD,
  },
});

// Send an email using async/await
export const sendOtpEmail = async (to, otp) => {
  await transporter.sendMail({
    from: process.env.EMAIL,
    to,
    subject: "Your OTP Code",
    html: `
      <div style="
        font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
        background-color: #f4f6f8;
        padding: 40px;
      ">
        <div style="
          max-width: 480px;
          margin: auto;
          background: #ffffff;
          border-radius: 12px;
          padding: 32px;
          box-shadow: 0 10px 25px rgba(0, 0, 0, 0.08);
        ">
          <h2 style="
            margin: 0 0 12px;
            color: #111827;
            text-align: center;
          ">
            Verify Your Email
          </h2>

          <p style="
            color: #4b5563;
            font-size: 15px;
            line-height: 1.6;
            text-align: center;
            margin-bottom: 28px;
          ">
            Use the OTP below to complete your verification.
            This code is valid for <b>5 minutes</b>.
          </p>

          <div style="
            text-align: center;
            margin-bottom: 24px;
          ">
            <span style="
              display: inline-block;
              background: #111827;
              color: #ffffff;
              font-size: 28px;
              letter-spacing: 6px;
              padding: 14px 24px;
              border-radius: 10px;
              font-weight: 600;
            ">
              ${otp}
            </span>
          </div>

          <p style="
            color: #6b7280;
            font-size: 13px;
            text-align: center;
            margin: 0;
          ">
            If you didn’t request this code, you can safely ignore this email.
          </p>

          <hr style="
            margin: 28px 0;
            border: none;
            border-top: 1px solid #e5e7eb;
          " />

          <p style="
            color: #9ca3af;
            font-size: 12px;
            text-align: center;
          ">
            © ${new Date().getFullYear()} Your Company. All rights reserved.
          </p>
        </div>
      </div>
    `,
  })
}
