import nodemailer from 'nodemailer';

const ensureTransporter = () => {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS } = process.env;

  if (!SMTP_HOST || !SMTP_PORT || !SMTP_USER || !SMTP_PASS) {
    throw Object.assign(new Error('Email transport is not configured'), { status: 500 });
  }

  return nodemailer.createTransport({
    host: SMTP_HOST,
    port: Number(SMTP_PORT),
    secure: Number(SMTP_PORT) === 465,
    auth: {
      user: SMTP_USER,
      pass: SMTP_PASS,
    },
  });
};

const buildMessage = ({ name, email, service, message }) => {
  const recipient = process.env.CONTACT_RECIPIENT || process.env.SMTP_USER;
  if (!recipient) {
    throw Object.assign(new Error('Contact recipient not configured'), { status: 500 });
  }

  return {
    from: `Inquiry Bot <${process.env.SMTP_USER}>`,
    to: recipient,
    replyTo: email,
    subject: `New contact inquiry from ${name}`,
    text: `Name: ${name}\nEmail: ${email}\nService: ${service}\n\nMessage:\n${message}`,
    html: `
      <h2>New contact inquiry</h2>
      <ul>
        <li><strong>Name:</strong> ${name}</li>
        <li><strong>Email:</strong> ${email}</li>
        <li><strong>Service:</strong> ${service}</li>
      </ul>
      <p><strong>Message</strong></p>
      <p>${message.replace(/\n/g, '<br/>')}</p>
    `,
  };
};

export const submitInquiry = async (req, res, next) => {
  try {
    const transporter = ensureTransporter();
    const emailOptions = buildMessage(req.validatedBody);

    await transporter.sendMail(emailOptions);

    res.status(201).json({ success: true });
  } catch (error) {
    next(error);
  }
};
