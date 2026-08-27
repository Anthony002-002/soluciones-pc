'use server'

import { prisma } from '@/lib/db/prisma'
import { getSession } from '@/lib/auth'
import { sendOrderCreatedEmail } from '@/lib/email'

export async function createOrder(formData: FormData) {
  try {
    const session = await getSession()
    const name = formData.get('name') as string
    const email = formData.get('email') as string
    const phone = formData.get('phone') as string
    const country = formData.get('country') as string
    const city = formData.get('city') as string
    const paymentMethod = formData.get('paymentMethod') as string
    const cartItemsStr = formData.get('cartItems') as string

    if (!name || !email || !phone || !country || !cartItemsStr) {
      return { error: 'Faltan campos requeridos.' }
    }

    const items = JSON.parse(cartItemsStr)
    if (!items || items.length === 0) {
      return { error: 'El carrito está vacío.' }
    }

    // Recalculate total server-side
    let total = 0
    const orderItemsData = []

    for (const item of items) {
      const product = await prisma.product.findUnique({ where: { id: item.productId } })
      if (!product) continue

      let price = product.price
      let variantName = null

      if (item.variantId) {
        const variant = await prisma.productVariant.findUnique({ where: { id: item.variantId } })
        if (variant && variant.productId === product.id) {
          price = variant.price
          variantName = variant.name
        }
      }

      const itemTotal = price * item.quantity
      total += itemTotal

      orderItemsData.push({
        productId: product.id,
        productName: product.name,
        variantName: variantName,
        quantity: item.quantity,
        unitPrice: price,
        total: itemTotal
      })
    }

    if (orderItemsData.length === 0) {
      return { error: 'Productos inválidos.' }
    }

    // Generate Order Number
    const count = await prisma.order.count()
    const orderNumber = `SP-${new Date().getFullYear()}-${String(count + 1).padStart(6, '0')}`

    const order = await prisma.order.create({
      data: {
        orderNumber,
        userId: session?.id || null,
        customerName: name,
        customerEmail: email,
        customerPhone: phone,
        customerCountry: country,
        customerCity: city,
        subtotal: total,
        discount: 0,
        total: total,
        paymentMethod: paymentMethod || 'Transferencia Bancaria',
        paymentStatus: 'PENDING_PAYMENT',
        orderStatus: 'PENDING_PAYMENT',
        items: {
          create: orderItemsData
        }
      }
    })

    // Send confirmation email
    await sendOrderCreatedEmail(email, orderNumber)

    return { orderNumber: order.orderNumber }
  } catch (error) {
    console.error(error)
    return { error: 'Hubo un error al procesar tu pedido.' }
  }
}

export async function getOrder(orderNumber: string) {
  return await prisma.order.findUnique({
    where: { orderNumber },
    include: { items: true, paymentProof: true }
  })
}
