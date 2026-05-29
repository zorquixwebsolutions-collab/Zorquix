import nodemailer from 'nodemailer'

function canSendEmail() {
  return Boolean(
    process.env.SMTP_HOST &&
      process.env.SMTP_PORT &&
      process.env.SMTP_USER &&
      process.env.SMTP_PASS &&
      process.env.CONTACT_TO_EMAIL,
  )
}

function createTransport() {
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT || 587),
    secure: String(process.env.SMTP_SECURE || 'false') === 'true',
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  })
}

export async function sendContactEmail(lead) {
  if (!canSendEmail()) {
    return { sent: false, skipped: true, error: 'SMTP env vars are missing.' }
  }

  try {
    const transporter = createTransport()
    await transporter.sendMail({
      from: process.env.SMTP_FROM || process.env.SMTP_USER,
      to: process.env.CONTACT_TO_EMAIL,
      replyTo: lead.email,
      subject: `New Zorquix enquiry: ${lead.service}`,
      text: [
        'New website enquiry',
        `Name: ${lead.name}`,
        `Email: ${lead.email}`,
        `Phone: ${lead.phone}`,
        `Service: ${lead.service}`,
        '',
        'Message:',
        lead.message,
      ].join('\n'),
    })

    return { sent: true, skipped: false }
  } catch (e) {
    const msg = e instanceof Error ? e.message : 'Unknown email error'
    return { sent: false, skipped: false, error: msg }
  }
}

