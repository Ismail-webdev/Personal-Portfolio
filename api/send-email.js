import nodemailer from "nodemailer";

export default async function handler(req, res) {
  if (req.method !== "POST")
    return res.status(405).json({ message: "Method Not Allowed" });

  const { name, email, subject, message, website } = req.body || {};

  // Honeypot: a hidden field real visitors never fill in. Bots usually do.
  if (website) return res.status(200).json({ ok: true });

  // Validate on the server too: browser checks can be skipped by anyone calling this URL directly
  const isText = (value, max) =>
    typeof value === "string" && value.trim().length > 0 && value.length <= max;
  if (
    !isText(name, 100) ||
    !isText(email, 200) ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    !isText(message, 5000) ||
    message.trim().length < 10 ||
    (subject && (typeof subject !== "string" || subject.length > 200))
  ) {
    return res.status(400).json({ ok: false, error: "Invalid form data" });
  }

  try {
    const transporter = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 465,
      secure: true,
      auth: {
        user: process.env.MY_EMAIL,
        pass: process.env.MY_EMAIL_APP_PASSWORD,
      },
    });

    await transporter.sendMail({
      from: `"Portfolio Contact" <${process.env.MY_EMAIL}>`,
      // Where messages arrive: CONTACT_TO_EMAIL if set in Vercel, otherwise the sending Gmail account
      to: process.env.CONTACT_TO_EMAIL || process.env.MY_EMAIL,
      replyTo: email,
      subject: subject || `Message from ${name}`,
      text: `
Name: ${name}
Email: ${email}

${message}
      `,
    });

    return res.status(200).json({ ok: true });
  } catch (error) {
    console.error("EMAIL ERROR:", error);
    return res.status(500).json({ ok: false, error: "Failed to send email" });
  }
}
