'use server'

import { prisma } from '@/lib/db/prisma'
import { revalidatePath } from 'next/cache'
import { sendPaymentApprovedEmail, sendEmail } from '@/lib/email'

export async function updateOrderStatus(orderId: string, status: string, reason?: string) {
  try {
    const order = await prisma.order.update({
      where: { id: orderId },
      data: { orderStatus: status }
    })

    if (status === 'PAYMENT_REJECTED' && reason) {
      await prisma.paymentProof.update({
        where: { orderId },
        data: { rejectionReason: reason }
      })
      await sendEmail({
        to: order.customerEmail,
        subject: `Actualización de tu pedido ${order.orderNumber} - Soluciones PC`,
        text: `Hola, hemos revisado tu pago para la orden ${order.orderNumber} pero ha sido rechazado.\nRazón: ${reason}\n\nPor favor, ingresa a tu cuenta para subir un comprobante válido.`,
        html: `<h2>Actualización de pago</h2><p>Hola, hemos revisado tu pago para la orden <strong>${order.orderNumber}</strong> pero ha sido <strong>rechazado</strong>.</p><p>Razón: ${reason}</p><p>Por favor, ingresa a tu <a href="${process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'}/mi-cuenta">cuenta</a> para subir un comprobante válido.</p>`
      })
    } else if (status === 'PAYMENT_APPROVED') {
      await sendPaymentApprovedEmail(order.customerEmail, order.orderNumber)
    }
    
    revalidatePath('/admin/pedidos')
    revalidatePath(`/admin/pedidos/${orderId}`)
    return { success: true }
  } catch (error) {
    return { error: 'Failed to update order status' }
  }
}

export async function deliverProduct(orderId: string, productId: string, deliveryData: any) {
  try {
    await prisma.digitalDelivery.create({
      data: {
        orderId,
        productId,
        deliveryType: deliveryData.type,
        licenseKey: deliveryData.licenseKey,
        instructions: deliveryData.instructions,
      }
    })

    // Check if all items are delivered (simplified logic: just set DELIVERED for the whole order here)
    const order = await prisma.order.update({
      where: { id: orderId },
      data: { orderStatus: 'DELIVERED' }
    })

    await sendEmail({
      to: order.customerEmail,
      subject: `¡Tus productos han sido entregados! - Soluciones PC`,
      text: `Hola, tu producto para la orden ${order.orderNumber} ya se encuentra disponible en tu cuenta. Inicia sesión para acceder a las instrucciones y credenciales.`,
      html: `<h2>¡Tus productos están listos!</h2><p>Tu producto para la orden <strong>${order.orderNumber}</strong> ya ha sido entregado de forma digital.</p><p>Inicia sesión en tu <a href="${process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'}/mi-cuenta">cuenta</a> para acceder a las instrucciones y credenciales.</p>`
    })

    revalidatePath(`/admin/pedidos/${orderId}`)
    return { success: true }
  } catch (error) {
    return { error: 'Failed to deliver product' }
  }
}
