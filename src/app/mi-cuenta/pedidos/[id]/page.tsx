import { prisma } from '@/lib/db/prisma'
import { getSession } from '@/lib/auth'
import Navbar from '@/components/Navbar'
import { notFound, redirect } from 'next/navigation'
import UploadProof from '@/components/UploadProof'

export default async function CustomerOrderDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const session = await getSession()
  if (!session) redirect('/login')

  const { id } = await params
  
  const order = await prisma.order.findUnique({
    where: { id },
    include: {
      items: true,
      paymentProof: true,
      delivery: true
    }
  })

  // Prevent users from seeing other people's orders
  if (!order || order.userId !== session.id) {
    notFound()
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Detalles del Pedido {order.orderNumber}</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <h2 className="text-xl font-bold text-gray-900 mb-4 border-b pb-2">Estado del Pedido</h2>
            <p className="mb-2"><strong>Estado Actual:</strong> <span className="text-blue-600 font-bold">{order.orderStatus}</span></p>
            <p className="text-sm text-gray-600 mb-4">Total a pagar: ${order.total}</p>

            {order.orderStatus === 'PENDING_PAYMENT' || order.orderStatus === 'PAYMENT_REJECTED' ? (
              <div>
                <p className="text-sm text-gray-600 mb-2">Por favor sube tu comprobante de pago.</p>
                <UploadProof orderId={order.id} existingProof={!!order.paymentProof} orderStatus={order.orderStatus} />
              </div>
            ) : order.paymentProof ? (
              <div className="bg-green-50 p-4 rounded text-green-800 border border-green-200 mt-4">
                Comprobante subido. Tu pago está en proceso o ya fue aprobado.
              </div>
            ) : null}
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <h2 className="text-xl font-bold text-gray-900 mb-4 border-b pb-2">Productos</h2>
            <div className="space-y-4">
              {order.items.map((item: any) => (
                <div key={item.id} className="flex justify-between items-center text-sm border-b pb-4 last:border-0 last:pb-0">
                  <div>
                    <span className="font-medium text-gray-900">{item.productName}</span>
                    {item.variantName && <span className="text-gray-500 ml-1">({item.variantName})</span>}
                    <span className="text-gray-500 ml-2">x {item.quantity}</span>
                  </div>
                  <span className="font-medium text-gray-900">${item.total}</span>
                </div>
              ))}
            </div>
            <div className="mt-4 pt-4 border-t flex justify-between font-bold text-lg text-gray-900">
              <span>Total pagado</span>
              <span>${order.total}</span>
            </div>
          </div>
        </div>

        {/* Entrega Digital */}
        {order.orderStatus === 'DELIVERED' || order.delivery.length > 0 ? (
          <div className="bg-white p-6 rounded-xl shadow-sm border border-green-200">
            <h2 className="text-xl font-bold text-green-700 mb-4 border-b border-green-100 pb-2">Tus Productos Digitales</h2>
            <div className="space-y-6">
              {order.delivery.map((d: any) => {
                const product = order.items.find((i: any) => i.productId === d.productId)
                return (
                  <div key={d.id} className="bg-green-50 p-4 rounded-lg">
                    <h3 className="font-bold text-green-900 mb-2">{product?.productName}</h3>
                    <p className="text-sm text-green-800 mb-1"><strong>Tipo de entrega:</strong> {d.deliveryType}</p>
                    {d.licenseKey && (
                      <div className="mt-3 bg-white p-3 rounded border border-green-200 break-all font-mono">
                        <span className="text-xs text-gray-500 block mb-1 uppercase">Clave / Licencia / Datos</span>
                        {d.licenseKey}
                      </div>
                    )}
                    {d.instructions && (
                      <div className="mt-3 text-sm text-green-800">
                        <strong>Instrucciones:</strong>
                        <p className="mt-1 whitespace-pre-wrap">{d.instructions}</p>
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          </div>
        ) : (
          order.orderStatus === 'PAYMENT_APPROVED' && (
             <div className="bg-blue-50 p-6 rounded-xl shadow-sm border border-blue-200 text-blue-800">
               <h2 className="text-xl font-bold mb-2">Pago Aprobado</h2>
               <p>Estamos preparando tu producto. Pronto aparecerán aquí tus licencias o instrucciones.</p>
             </div>
          )
        )}
      </main>
    </div>
  )
}
