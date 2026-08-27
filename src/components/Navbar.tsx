import Link from 'next/link'
import { ShoppingCart, User, Menu } from 'lucide-react'

export default function Navbar() {
  return (
    <nav className="bg-white border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link href="/" className="flex-shrink-0 flex items-center">
              <span className="text-2xl font-black text-blue-600 tracking-tighter">Soluciones<span className="text-gray-900">PC</span></span>
            </Link>
            <div className="hidden md:ml-10 md:flex md:space-x-8">
              <Link href="/" className="text-gray-500 hover:text-gray-900 inline-flex items-center px-1 pt-1 border-b-2 border-transparent hover:border-gray-300 text-sm font-medium">
                Inicio
              </Link>
              <Link href="/productos" className="border-blue-500 text-gray-900 inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium">
                Productos
              </Link>
              <Link href="/como-comprar" className="text-gray-500 hover:text-gray-900 inline-flex items-center px-1 pt-1 border-b-2 border-transparent hover:border-gray-300 text-sm font-medium">
                Cómo comprar
              </Link>
              <Link href="/contacto" className="text-gray-500 hover:text-gray-900 inline-flex items-center px-1 pt-1 border-b-2 border-transparent hover:border-gray-300 text-sm font-medium">
                Contacto
              </Link>
            </div>
          </div>
          <div className="flex items-center space-x-6">
            <Link href="/carrito" className="text-gray-500 hover:text-blue-600 transition-colors relative">
              <ShoppingCart className="h-6 w-6" />
            </Link>
            <Link href="/mi-cuenta" className="text-gray-500 hover:text-blue-600 transition-colors">
              <User className="h-6 w-6" />
            </Link>
            <div className="md:hidden flex items-center">
              <button className="text-gray-500 hover:text-gray-900">
                <Menu className="h-6 w-6" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  )
}
