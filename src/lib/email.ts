import nodemailer from 'nodemailer'

// Configure your SMTP transporter here
// Use environment variables in production
const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || 'smtp.ethereal.email',
  port: parseInt(process.env.SMTP_PORT || '587'),
  secure: process.env.SMTP_SECURE === 'true', // true for 465, false for other ports
  auth: {
    user: process.env.SMTP_USER || 'ethereal_user',
    pass: process.env.SMTP_PASS || 'ethereal_pass',
  },
})

export async function sendEmail({ to, subject, text, html }: { to: string, subject: string, text: string, html?: string }) {
  try {
    const info = await transporter.sendMail({
      from: `"Soluciones PC" <${process.env.SMTP_FROM || 'no-reply@solucionespc.com'}>`,
      to,
      subject,
      text,
      html: html || text,
    })
    console.log("Message sent: %s", info.messageId)
    return { success: true, messageId: info.messageId }
  } catch (error) {
    console.error("Error sending email", error)
    return { success: false, error }
  }
}

// Predefined templates
export async function sendOrderCreatedEmail(to: string, orderNumber: string) {
  return sendEmail({
    to,
    subject: `Recibimos tu pedido ${orderNumber}`,
    text: `Hola, recibimos tu pedido ${orderNumber}. Por favor revisa tu cuenta para las instrucciones de pago.`,
  })
}

export async function sendPaymentApprovedEmail(to: string, orderNumber: string) {
  return sendEmail({
    to,
    subject: `Tu pago para la orden ${orderNumber} fue aprobado`,
    text: `Hola, tu pago ha sido aprobado. Inicia sesión en tu cuenta para acceder a tus productos digitales.`,
  })
}
