import Navbar from '@/components/Navbar'

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white p-8 md:p-12 rounded-xl shadow-sm border border-gray-100">
          <h1 className="text-3xl font-bold text-gray-900 mb-8">Términos y Condiciones</h1>
          
          <div className="bg-yellow-50 border border-yellow-200 text-yellow-800 p-4 rounded-lg mb-8">
            <strong>Aviso:</strong> Los términos y condiciones deben ser revisados y adaptados por el propietario del negocio antes del lanzamiento.
          </div>

          <div className="prose prose-blue max-w-none text-gray-700 space-y-6">
            <p>Bienvenido a Soluciones PC. Al acceder y utilizar nuestro sitio web, aceptas cumplir con los siguientes términos y condiciones de uso.</p>
            
            <h2 className="text-xl font-bold text-gray-900 mt-8 mb-4">1. Uso del sitio</h2>
            <p>El contenido de las páginas de este sitio web es para tu información y uso general únicamente. Está sujeto a cambios sin previo aviso.</p>

            <h2 className="text-xl font-bold text-gray-900 mt-8 mb-4">2. Productos y Entregas</h2>
            <p>Soluciones PC vende productos y servicios digitales. La entrega de los mismos se realiza de forma electrónica una vez que el pago ha sido validado manualmente por nuestro equipo.</p>
            
            <h2 className="text-xl font-bold text-gray-900 mt-8 mb-4">3. Pagos y Reembolsos</h2>
            <p>Debido a la naturaleza digital de nuestros productos, todas las ventas son finales y no se ofrecen reembolsos una vez que la licencia, cuenta o enlace de descarga ha sido entregado, a menos que el producto presente fallas comprobables que no puedan ser resueltas por nuestro equipo de soporte.</p>
            
            <h2 className="text-xl font-bold text-gray-900 mt-8 mb-4">4. Privacidad</h2>
            <p>Tu privacidad es importante para nosotros. La información recopilada durante el proceso de compra es utilizada únicamente para procesar tu pedido y entregarte el servicio. No almacenamos datos sensibles de tarjetas de crédito o débito.</p>
          </div>
        </div>
      </main>
    </div>
  )
}
