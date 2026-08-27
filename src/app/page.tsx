import Navbar from '@/components/Navbar'
import Link from 'next/link'
import { ShieldCheck, Zap, HelpCircle, Package, ArrowRight } from 'lucide-react'

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar />
      
      {/* Hero Section */}
      <section className="bg-blue-600 text-white flex-grow flex items-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32 w-full text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6">Software original y soluciones digitales</h1>
          <p className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto mb-10">Compra tus productos digitales de forma rápida, sencilla y segura. Con soporte garantizado.</p>
          <div className="flex justify-center gap-4 flex-col sm:flex-row">
            <Link href="/productos" className="bg-white text-blue-600 font-bold py-4 px-8 rounded-full shadow-lg hover:bg-gray-100 transition-colors text-lg flex items-center justify-center gap-2">
              Ver productos <ArrowRight size={20} />
            </Link>
            <Link href="/como-comprar" className="bg-blue-700 text-white font-bold py-4 px-8 rounded-full shadow-lg hover:bg-blue-800 border border-blue-500 transition-colors text-lg text-center">
              Cómo comprar
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-16">¿Por qué comprar con Soluciones PC?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 text-blue-600">
                <Zap size={32} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Entrega digital</h3>
              <p className="text-gray-600">Recibe tu licencia o acceso directamente en tu cuenta tras la validación de pago.</p>
            </div>
            <div className="text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 text-blue-600">
                <HelpCircle size={32} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Atención al cliente</h3>
              <p className="text-gray-600">Soporte disponible para ayudarte antes, durante y después de tu compra.</p>
            </div>
            <div className="text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 text-blue-600">
                <Package size={32} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Proceso sencillo</h3>
              <p className="text-gray-600">Una plataforma diseñada para que completes tu pedido en pocos clics.</p>
            </div>
            <div className="text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 text-blue-600">
                <ShieldCheck size={32} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Seguridad</h3>
              <p className="text-gray-600">Pagos verificados y protección completa de tus datos personales.</p>
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-20 bg-gray-50 border-t border-gray-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-16">¿Cómo funciona?</h2>
          <div className="space-y-12">
            <div className="flex items-start gap-6">
              <div className="bg-blue-600 text-white font-bold text-2xl w-12 h-12 rounded-full flex items-center justify-center shrink-0">1</div>
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Elige tu producto</h3>
                <p className="text-gray-600 text-lg">Navega por nuestro catálogo y añade el producto o suscripción que necesites a tu carrito.</p>
              </div>
            </div>
            <div className="flex items-start gap-6">
              <div className="bg-blue-600 text-white font-bold text-2xl w-12 h-12 rounded-full flex items-center justify-center shrink-0">2</div>
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Realiza el pago y registra tu comprobante</h3>
                <p className="text-gray-600 text-lg">Haz la transferencia bancaria y sube el comprobante directamente en la plataforma.</p>
              </div>
            </div>
            <div className="flex items-start gap-6">
              <div className="bg-blue-600 text-white font-bold text-2xl w-12 h-12 rounded-full flex items-center justify-center shrink-0">3</div>
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Validamos tu pago y enviamos el producto</h3>
                <p className="text-gray-600 text-lg">Una vez aprobado, recibirás tus credenciales, licencias e instrucciones en tu panel de cliente.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-12 text-center">
        <div className="max-w-7xl mx-auto px-4">
          <p className="mb-4 text-xl font-bold text-white">Soluciones PC</p>
          <div className="flex justify-center gap-6 mb-8 text-sm">
            <Link href="/terminos-y-condiciones" className="hover:text-white transition">Términos y Condiciones</Link>
            <Link href="/politica-de-privacidad" className="hover:text-white transition">Política de Privacidad</Link>
          </div>
          <p className="text-xs">&copy; {new Date().getFullYear()} Soluciones PC. Todos los derechos reservados.</p>
        </div>
      </footer>
    </div>
  )
}
