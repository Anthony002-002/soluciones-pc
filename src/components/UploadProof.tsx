'use client'

import { useState } from 'react'
import { UploadCloud, CheckCircle, AlertCircle } from 'lucide-react'

export default function UploadProof({ 
  orderId, 
  existingProof, 
  orderStatus 
}: { 
  orderId: string, 
  existingProof: boolean, 
  orderStatus: string 
}) {
  const [file, setFile] = useState<File | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)

  // If there's an existing proof and the status is NOT rejected, show success state
  if ((existingProof && orderStatus !== 'PAYMENT_REJECTED') || success) {
    return (
      <div className="bg-green-50 text-green-800 p-4 rounded-lg flex items-start gap-3 border border-green-200">
        <CheckCircle className="h-5 w-5 mt-0.5 shrink-0" />
        <div>
          <h4 className="font-bold">Comprobante enviado</h4>
          <p className="text-sm">Hemos recibido tu comprobante y está siendo revisado. Te notificaremos cuando tu pago sea validado.</p>
        </div>
      </div>
    )
  }

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!file) {
      setError('Por favor selecciona un archivo.')
      return
    }

    setLoading(true)
    setError('')

    const formData = new FormData()
    formData.append('file', file)
    formData.append('orderId', orderId)

    try {
      const res = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      })

      const data = await res.json()
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Error al subir comprobante')
      }

      setSuccess(true)
    } catch (err: any) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="mt-4">
      {orderStatus === 'PAYMENT_REJECTED' && (
        <div className="bg-red-50 text-red-800 p-4 rounded-lg flex items-start gap-3 border border-red-200 mb-4">
          <AlertCircle className="h-5 w-5 mt-0.5 shrink-0" />
          <div>
            <h4 className="font-bold">Pago Rechazado</h4>
            <p className="text-sm">Tu comprobante anterior fue rechazado. Por favor, sube uno nuevo válido.</p>
          </div>
        </div>
      )}

      <form onSubmit={handleUpload} className="space-y-4">
        <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 flex flex-col items-center justify-center text-center">
          <UploadCloud className="h-10 w-10 text-gray-400 mb-2" />
          <p className="text-sm text-gray-600 mb-2">Haz clic o arrastra tu archivo aquí</p>
          <p className="text-xs text-gray-500 mb-4">JPG, PNG o PDF (Max. 5MB)</p>
          <input 
            type="file" 
            accept="image/jpeg,image/png,image/jpg,application/pdf"
            onChange={(e) => {
              if (e.target.files && e.target.files[0]) {
                setFile(e.target.files[0])
              }
            }}
            className="text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
          />
        </div>

        {error && <p className="text-red-500 text-sm">{error}</p>}

        <button
          type="submit"
          disabled={!file || loading}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg disabled:opacity-50 transition-colors"
        >
          {loading ? 'Subiendo...' : 'Enviar Comprobante'}
        </button>
      </form>
    </div>
  )
}
