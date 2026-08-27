import { NextResponse } from 'next/server'
import { v2 as cloudinary } from 'cloudinary'
import { prisma } from '@/lib/db/prisma'

// Configuration for Cloudinary
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
})

export async function POST(request: Request) {
  try {
    const data = await request.formData()
    const file: File | null = data.get('file') as unknown as File
    const orderId = data.get('orderId') as string

    if (!file || !orderId) {
      return NextResponse.json({ success: false, error: 'Falta archivo u orden.' }, { status: 400 })
    }

    // Validate type
    const validTypes = ['image/jpeg', 'image/png', 'image/jpg', 'application/pdf']
    if (!validTypes.includes(file.type)) {
      return NextResponse.json({ success: false, error: 'Tipo de archivo no permitido.' }, { status: 400 })
    }

    // Validate size (5MB max)
    if (file.size > 5 * 1024 * 1024) {
      return NextResponse.json({ success: false, error: 'El archivo excede los 5MB.' }, { status: 400 })
    }

    const bytes = await file.arrayBuffer()
    const buffer = Buffer.from(bytes)

    // Upload to Cloudinary using a Promise stream
    const uploadResult = await new Promise((resolve, reject) => {
      const uploadStream = cloudinary.uploader.upload_stream(
        { folder: 'soluciones_pc_proofs' },
        (error, result) => {
          if (error) return reject(error)
          resolve(result)
        }
      )
      uploadStream.end(buffer)
    })

    const fileUrl = (uploadResult as any).secure_url

    // Save proof to DB
    await prisma.paymentProof.upsert({
      where: { orderId },
      update: { fileUrl },
      create: {
        orderId,
        fileUrl
      }
    })

    // Update order status
    await prisma.order.update({
      where: { id: orderId },
      data: { orderStatus: 'PAYMENT_REVIEW' }
    })

    return NextResponse.json({ success: true, url: fileUrl })
  } catch (error) {
    console.error(error)
    return NextResponse.json({ success: false, error: 'Error al subir el archivo.' }, { status: 500 })
  }
}
