'use client'

import { useState } from 'react'

export default function CreateAppForm() {
  const [formData, setFormData] = useState({
    name: '',
    category: 'Motivación',
    color: '#6C63FF',
    contentType: 'frases',
    monetization: 'admob'
  })
  const [isGenerating, setIsGenerating] = useState(false)
  const [generatedApp, setGeneratedApp] = useState<any>(null)

  const categories = [
    'Motivación',
    'Frases Inspiradoras', 
    'Fitness',
    'Recetas',
    'Productividad',
    'Meditación',
    'Amor',
    'Éxito'
  ]

  const colors = [
    { name: 'Púrpura', value: '#6C63FF' },
    { name: 'Rosa', value: '#FF6B6B' },
    { name: 'Turquesa', value: '#4ECDC4' },
    { name: 'Azul', value: '#45B7D1' },
    { name: 'Verde', value: '#96CEB4' },
    { name: 'Naranja', value: '#FFA726' },
    { name: 'Rojo', value: '#EF5350' },
    { name: 'Índigo', value: '#5C6BC0' }
  ]

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsGenerating(true)

    try {
      const response = await fetch('/api/create-app', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          id: `app_${Date.now()}`
        })
      })

      const result = await response.json()
      
      if (result.success) {
        setGeneratedApp(result.app)
        
        // Guardar en localStorage
        const savedApps = localStorage.getItem('generatedApps')
        const apps = savedApps ? JSON.parse(savedApps) : []
        apps.push({
          ...result.app,
          createdAt: new Date().toISOString(),
          status: 'generated'
        })
        localStorage.setItem('generatedApps', JSON.stringify(apps))
        
        // Reset form
        setFormData({
          name: '',
          category: 'Motivación',
          color: '#6C63FF',
          contentType: 'frases',
          monetization: 'admob'
        })
      }
    } catch (error) {
      console.error('Error creating app:', error)
    } finally {
      setIsGenerating(false)
    }
  }

  const generateRandomName = () => {
    const prefixes = ['Frases de', 'Motivación', 'Inspiración', 'Palabras de', 'Mensajes de']
    const suffixes = ['Éxito', 'Vida', 'Amor', 'Fuerza', 'Esperanza', 'Sabiduría']
    
    const prefix = prefixes[Math.floor(Math.random() * prefixes.length)]
    const suffix = suffixes[Math.floor(Math.random() * suffixes.length)]
    
    setFormData(prev => ({
      ...prev,
      name: `${prefix} ${suffix}`
    }))
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-white rounded-lg shadow-lg p-8">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">🚀 Crear Nueva App</h2>
          <p className="text-gray-600">
            Completa los datos y genera tu app automáticamente con contenido incluido
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Nombre de la App */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Nombre de la App
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                placeholder="Ej: Frases Motivadoras"
                required
              />
              <button
                type="button"
                onClick={generateRandomName}
                className="px-4 py-2 bg-gray-100 text-gray-700 rounded-md hover:bg-gray-200 transition-colors"
              >
                🎲 Random
              </button>
            </div>
          </div>

          {/* Categoría */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Categoría
            </label>
            <select
              value={formData.category}
              onChange={(e) => setFormData(prev => ({ ...prev, category: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
            >
              {categories.map(category => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>
          </div>

          {/* Color Principal */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Color Principal
            </label>
            <div className="grid grid-cols-4 gap-3">
              {colors.map(color => (
                <button
                  key={color.value}
                  type="button"
                  onClick={() => setFormData(prev => ({ ...prev, color: color.value }))}
                  className={`p-3 rounded-lg border-2 transition-all ${
                    formData.color === color.value 
                      ? 'border-gray-900 scale-105' 
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div 
                    className="w-full h-8 rounded"
                    style={{ backgroundColor: color.value }}
                  ></div>
                  <p className="text-xs mt-1 text-gray-600">{color.name}</p>
                </button>
              ))}
            </div>
          </div>

          {/* Tipo de Contenido */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Tipo de Contenido
            </label>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setFormData(prev => ({ ...prev, contentType: 'frases' }))}
                className={`p-4 rounded-lg border-2 text-left transition-all ${
                  formData.contentType === 'frases'
                    ? 'border-primary bg-primary/5'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="text-2xl mb-2">💬</div>
                <h3 className="font-medium">Frases</h3>
                <p className="text-sm text-gray-600">Colección de frases inspiradoras</p>
              </button>
              
              <button
                type="button"
                onClick={() => setFormData(prev => ({ ...prev, contentType: 'imagenes' }))}
                className={`p-4 rounded-lg border-2 text-left transition-all ${
                  formData.contentType === 'imagenes'
                    ? 'border-primary bg-primary/5'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="text-2xl mb-2">🖼️</div>
                <h3 className="font-medium">Imágenes</h3>
                <p className="text-sm text-gray-600">Galería con frases en imágenes</p>
              </button>
            </div>
          </div>

          {/* Monetización */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Modo de Monetización
            </label>
            <select
              value={formData.monetization}
              onChange={(e) => setFormData(prev => ({ ...prev, monetization: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="admob">Google AdMob (Anuncios)</option>
              <option value="premium">Versión Premium</option>
              <option value="both">AdMob + Premium</option>
            </select>
          </div>

          {/* Botón Submit */}
          <button
            type="submit"
            disabled={isGenerating}
            className="w-full bg-gradient-to-r from-primary to-purple-600 text-white py-3 px-6 rounded-lg font-medium hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isGenerating ? (
              <span className="flex items-center justify-center">
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Generando App...
              </span>
            ) : (
              '🚀 Generar App'
            )}
          </button>
        </form>

        {/* Resultado */}
        {generatedApp && (
          <div className="mt-8 p-6 bg-green-50 border border-green-200 rounded-lg">
            <div className="flex items-center mb-4">
              <span className="text-2xl mr-2">✅</span>
              <h3 className="text-lg font-medium text-green-800">¡App Generada Exitosamente!</h3>
            </div>
            <div className="space-y-2 text-sm text-green-700">
              <p><strong>Nombre:</strong> {generatedApp.name}</p>
              <p><strong>Categoría:</strong> {generatedApp.category}</p>
              <p><strong>ID:</strong> {generatedApp.id}</p>
              <p><strong>Contenido:</strong> {generatedApp.contentCount} elementos generados</p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}