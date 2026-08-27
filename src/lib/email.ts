import nodemailer from 'nodemailer'

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.SMTP_USER, // e.g. anthonir002@gmail.com
    pass: process.env.SMTP_PASS, // e.g. 16-character app password
  },
})

export async function sendEmail({ to, subject, text, html }: { to: string, subject: string, text: string, html?: string }) {
  if (!process.env.SMTP_USER || !process.env.SMTP_PASS) {
    console.warn("SMTP credentials not configured. Skipping email sending.")
    return { success: false, error: "SMTP not configured" }
  }

  try {
    const info = await transporter.sendMail({
      from: `"Soluciones PC" <${process.env.SMTP_USER}>`,
      to,
      subject,
      text,
      html: html || text,
    })
    console.log("Email sent: %s", info.messageId)
    return { success: true, messageId: info.messageId }
  } catch (error) {
    console.error("Error sending email", error)
    return { success: false, error }
  }
}

export async function sendOrderCreatedEmail(to: string, orderNumber: string) {
  return sendEmail({
    to,
    subject: `Recibimos tu pedido ${orderNumber} - Soluciones PC`,
    html: `
      <h2>¡Gracias por tu pedido en Soluciones PC!</h2>
      <p>Hemos recibido correctamente tu orden número <strong>${orderNumber}</strong>.</p>
      <p>Por favor revisa tu <a href="${process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'}/mi-cuenta">panel de cliente</a> para conocer el estado y seguir las instrucciones de pago si aplican.</p>
      <br />
      <p>Si tienes dudas, contáctanos a través de WhatsApp.</p>
      <p>El equipo de Soluciones PC</p>
    `,
    text: `Hola, recibimos tu pedido ${orderNumber}. Por favor revisa tu cuenta para las instrucciones de pago.`,
  })
}

export async function sendPaymentApprovedEmail(to: string, orderNumber: string) {
  return sendEmail({
    to,
    subject: `Tu pago para la orden ${orderNumber} fue aprobado - Soluciones PC`,
    html: `
      <h2>¡Tu pago ha sido aprobado!</h2>
      <p>Nos complace informarte que hemos validado el pago de tu orden <strong>${orderNumber}</strong>.</p>
      <p>Ya estamos procesando la entrega. Inicia sesión en tu <a href="${process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'}/mi-cuenta">panel de cliente</a> para acceder a tus licencias digitales e instrucciones.</p>
      <br />
      <p>Gracias por confiar en Soluciones PC.</p>
    `,
    text: `Hola, tu pago ha sido aprobado. Inicia sesión en tu cuenta para acceder a tus productos digitales.`,
  })
}
