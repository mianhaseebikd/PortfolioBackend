import nodemailer from "nodemailer";

let transporter = null;

const isEmailConfigured = () =>
  Boolean(process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS);

const getTransporter = () => {
  if (!isEmailConfigured()) return null;
  if (transporter) return transporter;

  transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT || 587),
    secure: String(process.env.SMTP_SECURE || "false") === "true",
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });

  return transporter;
};

const getFromAddress = () =>
  process.env.SMTP_FROM || process.env.SMTP_USER || "portfolio@example.com";

const sendEmail = async ({ to, subject, html, text }) => {
  const transport = getTransporter();
  if (!transport) {
    console.warn("Email skipped: SMTP is not configured.");
    return { sent: false, reason: "smtp_not_configured" };
  }

  if (!to) {
    return { sent: false, reason: "missing_recipient" };
  }

  await transport.sendMail({
    from: getFromAddress(),
    to,
    subject,
    html,
    text,
  });

  return { sent: true };
};

const getOwnerEmail = (siteSettings = {}) =>
  siteSettings.notificationEmail || siteSettings.primaryEmail || process.env.ADMIN_EMAIL || "";

const sendContactNotification = async ({ contact, siteSettings }) => {
  const ownerEmail = getOwnerEmail(siteSettings);
  if (!ownerEmail) return { sent: false, reason: "missing_owner_email" };

  return sendEmail({
    to: ownerEmail,
    subject: `New contact message: ${contact.subject}`,
    text: [
      `Name: ${contact.name}`,
      `Email: ${contact.email}`,
      `Phone: ${contact.phone || "-"}`,
      `Subject: ${contact.subject}`,
      "",
      contact.message,
    ].join("\n"),
    html: `
      <h2>New Contact Message</h2>
      <p><strong>Name:</strong> ${contact.name}</p>
      <p><strong>Email:</strong> ${contact.email}</p>
      <p><strong>Phone:</strong> ${contact.phone || "-"}</p>
      <p><strong>Subject:</strong> ${contact.subject}</p>
      <p>${String(contact.message || "").replace(/\n/g, "<br/>")}</p>
    `,
  });
};

const sendContactAutoReply = async ({ contact, siteSettings }) => {
  const siteName = siteSettings.siteName || "Portfolio";
  return sendEmail({
    to: contact.email,
    subject: `Thanks for contacting ${siteName}`,
    text: `Hi ${contact.name},\n\nThanks for your message. I received it and will get back to you soon.\n\nRegards,\n${siteName}`,
    html: `
      <p>Hi ${contact.name},</p>
      <p>Thanks for your message. I received it and will get back to you soon.</p>
      <p>Regards,<br/>${siteName}</p>
    `,
  });
};

const sendNewsletterWelcome = async ({ subscriber, siteSettings }) => {
  const siteName = siteSettings.siteName || "Portfolio";
  return sendEmail({
    to: subscriber.email,
    subject: `Welcome to ${siteName} newsletter`,
    text: `Thanks for subscribing to ${siteName}. You will receive updates soon.`,
    html: `<p>Thanks for subscribing to <strong>${siteName}</strong>.</p><p>You will receive updates soon.</p>`,
  });
};

const sendNewsletterOwnerAlert = async ({ subscriber, siteSettings }) => {
  const ownerEmail = getOwnerEmail(siteSettings);
  if (!ownerEmail) return { sent: false, reason: "missing_owner_email" };

  return sendEmail({
    to: ownerEmail,
    subject: "New newsletter subscriber",
    text: `New subscriber: ${subscriber.email}`,
    html: `<p>New newsletter subscriber: <strong>${subscriber.email}</strong></p>`,
  });
};

const sendContactReplyEmail = async ({ contact, replyMessage, subject, siteSettings }) => {
  const siteName = siteSettings.siteName || "Portfolio";
  return sendEmail({
    to: contact.email,
    subject: subject || `Re: ${contact.subject}`,
    text: replyMessage,
    html: `
      <p>${String(replyMessage).replace(/\n/g, "<br/>")}</p>
      <p>Regards,<br/>${siteName}</p>
    `,
  });
};

export {
  isEmailConfigured,
  sendContactAutoReply,
  sendContactNotification,
  sendContactReplyEmail,
  sendEmail,
  sendNewsletterOwnerAlert,
  sendNewsletterWelcome,
};
