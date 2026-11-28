import nodemailer from "nodemailer";
import dotenv from "dotenv";

dotenv.config();

const transporter = nodemailer.createTransport({
  service: "Gmail",
  auth: {
    user: process.env.SMTP_EMAIL,
    pass: process.env.SMTP_PASSWORD,
  },
});

// Reusable appointment email sender (safe against failures)
export const sendAppointmentEmail = async ({
  to,
  recipientName,
  subject,
  title,
  message,
  appointmentDetails,
  actionText,
  actionUrl,
}) => {
  if (!process.env.SMTP_EMAIL || !process.env.SMTP_PASSWORD) {
    console.log("Email notification skipped (no SMTP credentials configured):", { to, subject });
    return { success: false, message: "SMTP credentials not configured." };
  }

  const { date, startTime, endTime, durationMinutes, counsellorName, studentName, status } = appointmentDetails || {};

  const html = `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="utf-8">
        <style>
          body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #f8fafc; margin: 0; padding: 20px; }
          .container { max-width: 560px; margin: 0 auto; background: #ffffff; border-radius: 16px; overflow: hidden; border: 1px solid #e2e8f0; }
          .header { background: linear-gradient(135deg, #3b66ff, #4f46e5); padding: 32px 24px; text-align: center; color: white; }
          .content { padding: 32px 24px; color: #1e293b; line-height: 1.6; }
          .details-card { background: #f1f5f9; border-radius: 12px; padding: 20px; margin: 24px 0; border: 1px solid #e2e8f0; }
          .row { display: flex; justify-content: space-between; margin-bottom: 8px; font-size: 14px; }
          .label { color: #64748b; font-weight: 500; }
          .value { color: #0f172a; font-weight: 600; }
          .status-badge { display: inline-block; padding: 4px 12px; border-radius: 9999px; font-size: 12px; font-weight: 700; text-transform: uppercase; background: #dbeafe; color: #1d4ed8; }
          .footer { padding: 20px 24px; text-align: center; font-size: 12px; color: #94a3b8; border-top: 1px solid #f1f5f9; }
          .btn { display: inline-block; padding: 12px 28px; background: #3b66ff; color: #ffffff !important; border-radius: 10px; text-decoration: none; font-weight: 600; font-size: 14px; margin-top: 16px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1 style="margin: 0; font-size: 24px; font-weight: 800; letter-spacing: -0.5px;">ElevateU</h1>
            <p style="margin: 6px 0 0; opacity: 0.9; font-size: 14px;">Student Mentorship & Guidance</p>
          </div>
          <div class="content">
            <h2 style="font-size: 18px; color: #0f172a; margin-top: 0;">${title}</h2>
            <p style="font-size: 14px; color: #475569;">Hello <strong>${recipientName}</strong>,</p>
            <p style="font-size: 14px; color: #475569;">${message}</p>
            
            <div class="details-card">
              <div style="margin-bottom: 12px;">
                <span class="status-badge">${status || "CONFIRMED"}</span>
              </div>
              ${counsellorName ? `<div class="row"><span class="label">Counsellor:</span><span class="value">${counsellorName}</span></div>` : ""}
              ${studentName ? `<div class="row"><span class="label">Student:</span><span class="value">${studentName}</span></div>` : ""}
              <div class="row"><span class="label">Date:</span><span class="value">${date}</span></div>
              <div class="row"><span class="label">Time:</span><span class="value">${startTime} – ${endTime}</span></div>
              ${durationMinutes ? `<div class="row"><span class="label">Duration:</span><span class="value">${durationMinutes} minutes</span></div>` : ""}
              <div class="row"><span class="label">Time Zone:</span><span class="value">Asia/Kolkata (IST)</span></div>
            </div>

            ${actionUrl ? `
              <div style="text-align: center; margin-top: 24px;">
                <a href="${actionUrl}" class="btn">${actionText || "View in Dashboard"}</a>
              </div>
            ` : ""}
          </div>
          <div class="footer">
            <p style="margin: 0;">&copy; ${new Date().getFullYear()} ElevateU Platform. All rights reserved.</p>
          </div>
        </div>
      </body>
    </html>
  `;

  try {
    await transporter.sendMail({
      from: `"ElevateU Guidance" <${process.env.SMTP_EMAIL}>`,
      to,
      subject,
      html,
    });
    return { success: true };
  } catch (err) {
    console.error("Appointment email notification error (safely logged):", err.message);
    return { success: false, error: err.message };
  }
};
