import React from 'react'
import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="p-6 bg-white rounded-lg border shadow">
      <h2 className="text-xl font-semibold">404</h2>
      <p className="text-gray-600">No encontramos esa ruta.</p>
      <Link to="/home" className="mt-3 inline-block underline">Volver al inicio</Link>
    </div>
  )
}
