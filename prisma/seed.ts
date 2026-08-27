import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  const adminPassword = await bcrypt.hash('admin123', 10)
  
  await prisma.user.upsert({
    where: { email: 'admin@example.com' },
    update: {},
    create: {
      email: 'admin@example.com',
      name: 'Admin',
      password: adminPassword,
      role: 'ADMIN'
    }
  })

  // Product 1
  const office = await prisma.product.upsert({
    where: { slug: 'microsoft-office' },
    update: {},
    create: {
      name: 'Microsoft Office',
      slug: 'microsoft-office',
      shortDescription: 'Productividad esencial para tu PC.',
      description: 'Compra Microsoft Office con entrega inmediata y activacion garantizada.',
      category: 'Office',
      price: 50,
      features: JSON.stringify(['Instalación en PC compatible', 'Aplicaciones de Office', 'Word', 'Excel', 'PowerPoint', 'Outlook']),
      variants: {
        create: [
          { name: 'Office 2019', price: 40 },
          { name: 'Office 2021', price: 50 },
          { name: 'Office 2024', price: 60 }
        ]
      }
    }
  })

  // Product 2
  const windows = await prisma.product.upsert({
    where: { slug: 'windows' },
    update: {},
    create: {
      name: 'Windows',
      slug: 'windows',
      shortDescription: 'Sistema operativo Windows',
      description: 'Windows 10 o Windows 11 para tu computadora.',
      category: 'Windows',
      price: 50,
      features: JSON.stringify(['Sistema operativo moderno', 'Actualizaciones', 'Seguridad mejorada']),
      variants: {
        create: [
          { name: 'Windows 10', price: 45 },
          { name: 'Windows 11', price: 55 }
        ]
      }
    }
  })

  // Product 3
  const m365 = await prisma.product.upsert({
    where: { slug: 'microsoft-365' },
    update: {},
    create: {
      name: 'Microsoft 365',
      slug: 'microsoft-365',
      shortDescription: 'Suscripcion Microsoft 365',
      description: 'Todas las aplicaciones de Office en una sola suscripción.',
      category: 'Suscripciones',
      price: 30,
      features: JSON.stringify(['Tipo de suscripción: Anual', 'Duración: 1 Año', 'Dispositivos compatibles: Múltiples', 'Aplicaciones incluidas: Word, Excel, etc.', 'Condiciones de uso: Personal'])
    }
  })

  // Product 4
  const gemini = await prisma.product.upsert({
    where: { slug: 'gemini-pro' },
    update: {},
    create: {
      name: 'Gemini Pro',
      slug: 'gemini-pro',
      shortDescription: 'Inteligencia artificial avanzada',
      description: 'Suscripcion a Gemini Pro con capacidades avanzadas.',
      category: 'IA',
      price: 30,
      features: JSON.stringify(['Beneficios: IA', 'Duración: 1 mes', 'Condiciones: Uso personal', 'Forma de entrega: Digital'])
    }
  })

  await prisma.paymentMethod.create({
    data: {
      name: 'Transferencia Bancaria',
      type: 'transfer',
      details: JSON.stringify({
        bank: 'Banco Nacional',
        accountName: 'Soluciones PC',
        accountNumber: '1234567890',
        accountType: 'Corriente',
        identification: '12345678-9',
        additionalInfo: 'Incluir número de orden en concepto.'
      })
    }
  })

  console.log('Seed executed successfully')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
