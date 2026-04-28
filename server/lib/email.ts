import nodemailer from "nodemailer";

const smtpHost = process.env.SMTP_HOST;
const smtpPort = Number(process.env.SMTP_PORT ?? "587");
const smtpUser = process.env.SMTP_USER;
const smtpPass = process.env.SMTP_PASS;
const emailFrom = process.env.EMAIL_FROM ?? "no-reply@hawksrfit.local";

const isEmailConfigured = Boolean(
  smtpHost &&
    Number.isFinite(smtpPort) &&
    smtpUser &&
    smtpPass &&
    emailFrom,
);

const transporter = isEmailConfigured
  ? nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpPort === 465,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    })
  : null;

type SendVerificationEmailParams = {
  to: string;
  verificationUrl: string;
};

export const sendVerificationEmail = async ({
  to,
  verificationUrl,
}: SendVerificationEmailParams) => {
  if (!transporter) {
    console.warn(
      `Email provider not configured. Verification link for ${to}: ${verificationUrl}`,
    );
    return;
  }

  await transporter.sendMail({
    from: emailFrom,
    to,
    subject: "Confirm your HawksRFit account",
    text: `Welcome to HawksRFit!\n\nConfirm your email by visiting this link:\n${verificationUrl}\n\nThis link expires in 24 hours.`,
    html: `<p>Welcome to HawksRFit!</p><p>Confirm your email by clicking this link:</p><p><a href="${verificationUrl}">${verificationUrl}</a></p><p>This link expires in 24 hours.</p>`,
  });
};

type SendPasswordResetEmailParams = {
  to: string;
  resetUrl: string;
};

export const sendPasswordResetEmail = async ({
  to,
  resetUrl,
}: SendPasswordResetEmailParams) => {
  if (!transporter) {
    console.warn(
      `Email provider not configured. Password reset link for ${to}: ${resetUrl}`,
    );
    return;
  }

  await transporter.sendMail({
    from: emailFrom,
    to,
    subject: "Reset your HawksRFit password",
    text: `We received a request to reset your password.\n\nUse this link to set a new password:\n${resetUrl}\n\nThis link expires in 1 hour.`,
    html: `<p>We received a request to reset your password.</p><p>Use this link to set a new password:</p><p><a href="${resetUrl}">${resetUrl}</a></p><p>This link expires in 1 hour.</p>`,
  });
};
